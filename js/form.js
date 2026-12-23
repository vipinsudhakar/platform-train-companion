// The journey form: fills the dropdowns for the chosen train, checks the answers, and starts the example journey.
window.Platform = window.Platform || {};

Platform.form = (function () {
  const { trains, time } = Platform;
  const NOT_FOR_PASSENGERS = ['ENG', 'PWR', 'GRD', 'PC'];
  const FIELDS = ['train', 'from', 'to', 'coach', 'date'];
  // A train can run very late, so a journey only counts as over a day after it should have ended.
  const GRACE = 24 * 60 * time.MINUTE;

  // Numbered coaches grouped by type: [{ type: 'C', coaches: ['C1', 'C2'] }, ...]. General coaches have no number.
  function coachGroups(train) {
    const groups = [];
    for (const coach of train.coaches) {
      if (coach === 'GN' || NOT_FOR_PASSENGERS.includes(coach)) continue;
      const type = coach.replace(/\d+$/, '');
      let group = groups.find((g) => g.type === type);
      if (!group) groups.push(group = { type, coaches: [] });
      group.coaches.push(coach);
    }
    const number = (coach) => Number(coach.replace(/^\D+/, ''));
    groups.forEach((group) => group.coaches.sort((a, b) => number(a) - number(b)));
    return groups;
  }

  function arrivalOf({ train, from, to, date }) {
    const schedule = time.buildSchedule(trains[train], time.startDateFor(trains[train], from, date));
    return schedule.find((stop) => stop.code === to).arrives;
  }

  // Returns { field: text key } for every field that's wrong. An empty object means the journey is fine.
  // The journey page uses it too, because anyone can type anything into a link.
  function validate(values, now) {
    const train = Object.keys(trains).includes(values.train) ? trains[values.train] : null;
    if (!train) return { train: 'error.train' };

    const errors = {};
    const from = train.stops.findIndex((stop) => stop.code === values.from);
    const to = train.stops.findIndex((stop) => stop.code === values.to);

    if (from === -1 || from === train.stops.length - 1) errors.from = 'error.from';
    if (to === -1) errors.to = 'error.to';
    else if (from !== -1 && to <= from) errors.to = 'error.order';

    if (!train.coaches.includes(values.coach) || NOT_FOR_PASSENGERS.includes(values.coach)) {
      errors.coach = 'error.coach';
    }

    if (!time.isValidDate(values.date || '')) errors.date = 'error.date';
    else if (!errors.from && !errors.to && now > arrivalOf(values) + GRACE) errors.date = 'error.past';

    return errors;
  }

  // Today's Kovai Express, or tomorrow's if today's has already reached Salem
  function exampleJourney(now) {
    const journey = { train: '12676', from: 'TUP', to: 'SA', coach: 'C1', date: time.dateInIndia(now) };
    if (now >= arrivalOf(journey)) journey.date = time.addDays(journey.date, 1);
    return journey;
  }

  function start(form) {
    const { t, stationName, onChange, language } = Platform.i18n;
    const summary = document.getElementById('error-summary');
    const trainInputs = [...form.querySelectorAll('[name="train"]')];
    let errors = {};

    const chosenTrain = () => trains[form.elements.train.value];

    function option(value, label) {
      return new Option(label, value);
    }

    // Swaps the options but keeps the current answer if it's still possible
    function refill(select, options) {
      const { value } = select;
      select.replaceChildren(...options);
      select.value = value;
      if (select.selectedIndex === -1) select.selectedIndex = 0;
    }

    function fillDropdowns() {
      const train = chosenTrain();
      const { from, to, coach } = form.elements;
      if (!train) {
        for (const select of [from, to, coach]) refill(select, [option('', t('form.chooseTrain'))]);
        return;
      }

      const stations = (stops) => [
        option('', t('form.chooseStation')),
        ...stops.map(({ code }) => option(code, stationName(code))),
      ];
      refill(from, stations(train.stops.slice(0, -1)));
      const boarding = train.stops.findIndex((stop) => stop.code === from.value);
      refill(to, stations(train.stops.slice(Math.max(boarding, 0) + 1)));

      refill(coach, [
        option('', t('form.chooseCoach')),
        ...coachGroups(train).map(({ type, coaches }) => {
          const group = document.createElement('optgroup');
          group.label = t('code.' + type);
          group.append(...coaches.map((code) => option(code, code)));
          return group;
        }),
        option('GN', t('form.general')),
      ]);
    }

    // Answers are kept in this page's address, so they survive a refresh and the Back button.
    // The language isn't: it's saved on the device, and an old address shouldn't change it back.
    function rememberAnswers() {
      const answers = new URLSearchParams(new FormData(form));
      answers.delete('lang');
      try {
        history.replaceState(null, '', '?' + answers);
      } catch {
        // Some browsers don't allow this for a page opened as a file. Everything else still works.
      }
    }

    function restoreAnswers() {
      const answers = new URLSearchParams(location.search);
      const { train, from, to, coach, date } = form.elements;
      train.value = answers.get('train');
      fillDropdowns();
      from.value = answers.get('from') ?? '';
      if (from.selectedIndex === -1) from.selectedIndex = 0;
      fillDropdowns();
      for (const [select, name] of [[to, 'to'], [coach, 'coach']]) {
        select.value = answers.get(name) ?? '';
        if (select.selectedIndex === -1) select.selectedIndex = 0;
      }
      const day = answers.get('date') ?? '';
      date.value = time.isValidDate(day) ? day : time.dateInIndia(Date.now());
    }

    const controlsOf = (field) => (field === 'train' ? trainInputs : [form.elements[field]]);

    function showErrors() {
      for (const field of FIELDS) {
        const message = document.getElementById(field + '-error');
        message.hidden = !errors[field];
        message.textContent = errors[field] ? t(errors[field]) : '';
        for (const control of controlsOf(field)) {
          if (errors[field]) control.setAttribute('aria-invalid', 'true');
          else control.removeAttribute('aria-invalid');
        }
      }

      const wrong = FIELDS.filter((field) => errors[field]);
      document.getElementById('error-list').replaceChildren(...wrong.map((field) => {
        const link = document.createElement('a');
        link.href = '#' + controlsOf(field)[0].id;
        link.textContent = t(errors[field]);
        // Moving focus ourselves, because a link alone only scrolls to a dropdown in some browsers
        link.addEventListener('click', (event) => {
          event.preventDefault();
          controlsOf(field)[0].focus();
        });
        const item = document.createElement('li');
        item.append(link);
        return item;
      }));
      summary.hidden = wrong.length === 0;
    }

    form.addEventListener('change', (event) => {
      if (event.target.name === 'train' || event.target.name === 'from') fillDropdowns();
      rememberAnswers();
      if (errors[event.target.name]) {
        delete errors[event.target.name];
        showErrors();
      }
    });

    form.addEventListener('submit', (event) => {
      errors = validate(Object.fromEntries(new FormData(form)), Date.now());
      showErrors();
      if (Object.keys(errors).length > 0) {
        event.preventDefault();
        summary.focus();
      }
    });

    document.getElementById('example-journey').addEventListener('click', () => {
      const journey = new URLSearchParams({ ...exampleJourney(Date.now()), lang: language() });
      location.href = form.getAttribute('action') + '?' + journey;
    });

    onChange(() => {
      form.elements.lang.value = language();
      fillDropdowns();
      showErrors();
    });

    // Our own messages replace the browser's, which can't be translated or enlarged
    form.noValidate = true;
    form.elements.lang.value = language();
    restoreAnswers();
    // After a refresh, browsers put some old answers back once this script has run. The address is more complete.
    // "persisted" means the whole page was kept in memory, so nothing was lost.
    window.addEventListener('pageshow', (event) => {
      if (!event.persisted) restoreAnswers();
    });
  }

  if (typeof document !== 'undefined') {
    const form = document.getElementById('journey-form');
    if (form) start(form);
  }

  return { coachGroups, validate, exampleJourney };
})();
