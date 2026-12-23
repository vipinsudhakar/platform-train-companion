// Works out where a train should be, from the timetable, the clock and any delay.
// Every moment is a normal timestamp in milliseconds. Every date is a 'YYYY-MM-DD' string in Indian time.
window.Platform = window.Platform || {};

Platform.time = (function () {
  const MINUTE = 60 * 1000;
  const DAY = 24 * 60 * MINUTE;
  const IST_OFFSET = 330 * MINUTE; // India is UTC+5:30 all year

  function dateToUtc(date) {
    const [year, month, day] = date.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  }

  // Shifting by the offset and then reading the UTC fields gives Indian time on any device.
  function dateInIndia(moment) {
    return new Date(moment + IST_OFFSET).toISOString().slice(0, 10);
  }

  function clockInIndia(moment) {
    return new Date(moment + IST_OFFSET).toISOString().slice(11, 16);
  }

  function isValidDate(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
    const moment = dateToUtc(date);
    return !Number.isNaN(moment) && new Date(moment).toISOString().slice(0, 10) === date;
  }

  function addDays(date, days) {
    return new Date(dateToUtc(date) + days * DAY).toISOString().slice(0, 10);
  }

  function momentOf(startDate, day, clock) {
    const [hours, minutes] = clock.split(':').map(Number);
    return dateToUtc(startDate) + (day - 1) * DAY + (hours * 60 + minutes) * MINUTE - IST_OFFSET;
  }

  function findStop(stops, code) {
    const index = stops.findIndex((stop) => stop.code === code);
    if (index === -1) throw new Error('No stop ' + code + ' on this train');
    return index;
  }

  // Someone boarding 12674 at Erode at 00:25 on the 24th is on the train that left Coimbatore on the 23rd.
  function startDateFor(train, boardingCode, boardingDate) {
    const stop = train.stops[findStop(train.stops, boardingCode)];
    return addDays(boardingDate, 1 - stop.day);
  }

  function buildSchedule(train, startDate) {
    return train.stops.map((stop) => ({
      code: stop.code,
      arrives: stop.arr ? momentOf(startDate, stop.day, stop.arr) : null,
      departs: stop.dep ? momentOf(startDate, stop.day, stop.dep) : null,
    }));
  }

  // Minutes late, from the passenger saying "we are at this station now".
  // The first station has no arrival. There we round up, so the train isn't shown as gone while they're still in it.
  function delayFromTap(schedule, code, now) {
    const stop = schedule[findStop(schedule, code)];
    const late = stop.arrives === null
      ? Math.ceil((now - stop.departs) / MINUTE)
      : Math.floor((now - stop.arrives) / MINUTE);
    return Math.max(0, late);
  }

  // state: 'before' the train starts, 'at' stop index, 'between' stop index and the next one, or 'ended'.
  // tappedIndex is the last station the passenger confirmed. The train is never shown before it.
  function positionAt(schedule, now, delay = 0, tappedIndex = -1) {
    const time = now - delay * MINUTE;
    const last = schedule.length - 1;

    let index = -1;
    schedule.forEach((stop, i) => {
      if (stop.arrives !== null && time >= stop.arrives) index = i;
      if (stop.departs !== null && time > stop.departs) index = i;
    });

    if (index < tappedIndex) return { state: tappedIndex === last ? 'ended' : 'at', index: tappedIndex };
    if (index === -1) return { state: 'before', index: 0 };
    if (index === last) return { state: 'ended', index };
    return { state: time <= schedule[index].departs ? 'at' : 'between', index };
  }

  return {
    MINUTE, dateInIndia, clockInIndia, isValidDate, addDays, momentOf,
    startDateFor, buildSchedule, delayFromTap, positionAt,
  };
})();
