const test = require('node:test');
const assert = require('node:assert/strict');
const { trains, form, strings } = require('./load')('data/trains.js', 'data/strings.js', 'time.js', 'form.js');

const ist = (text) => Date.parse(text.replace(' ', 'T') + '+05:30');
const now = ist('2026-12-23 12:00');
const good = { train: '12676', from: 'TUP', to: 'SA', coach: 'C1', date: '2026-12-23' };
const check = (changes, at = now) => form.validate({ ...good, ...changes }, at);

test('a good journey has no errors', () => {
  assert.deepEqual(check({}), {});
  assert.deepEqual(check({ coach: 'GN' }), {});
});

test('without a train, only the train is asked for', () => {
  assert.deepEqual(form.validate({}, now), { train: 'error.train' });
  assert.deepEqual(check({ train: '99999' }), { train: 'error.train' });
  assert.deepEqual(check({ train: 'constructor' }), { train: 'error.train' });
});

test('missing answers are all reported together', () => {
  assert.deepEqual(form.validate({ train: '12676', from: '', to: '', coach: '', date: '' }, now), {
    from: 'error.from', to: 'error.to', coach: 'error.coach', date: 'error.date',
  });
});

test('stations must be on this train and in the right order', () => {
  assert.deepEqual(check({ to: 'TUP' }), { to: 'error.order' });
  assert.deepEqual(check({ from: 'SA', to: 'TUP' }), { to: 'error.order' });
  assert.deepEqual(check({ from: 'CBF' }), { from: 'error.from' });
  assert.equal(check({ from: 'MAS' }).from, 'error.from');
});

test('coaches must be on this train and carry passengers', () => {
  for (const coach of ['S1', 'C3', 'ENG', 'PWR', 'PC', 'GRD', '']) assert.deepEqual(check({ coach }), { coach: 'error.coach' }, coach);
});

test('dates must exist', () => {
  for (const date of ['', '2027-02-30', 'tomorrow']) assert.deepEqual(check({ date }), { date: 'error.date' }, date);
});

test('a journey is only over a day after its arrival time, in case the train is very late', () => {
  assert.deepEqual(check({}, ist('2026-12-24 17:00')), {});
  assert.deepEqual(check({}, ist('2026-12-24 18:00')), { date: 'error.past' });
});

test('someone already on last night\'s train can still fill it in', () => {
  const night = { train: '12674', from: 'CBE', to: 'MAS', coach: 'S4', date: '2026-12-23' };
  assert.deepEqual(form.validate(night, ist('2026-12-24 03:00')), {});
});

test('coaches are grouped by type and counted up, whichever way the train faces', () => {
  assert.deepEqual(form.coachGroups(trains['12676']).map((g) => g.type), ['C', 'D']);
  const groups = form.coachGroups(trains['12673']);
  assert.deepEqual(groups.map((g) => g.type), ['S', 'B', 'A', 'H']);
  assert.deepEqual(groups[0].coaches, ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7', 'S8', 'S9']);
  assert.equal(form.coachGroups(trains['12676'])[1].coaches.at(-1), 'D13');
});

test('every coach type has a name', () => {
  for (const train of Object.values(trains)) {
    for (const { type } of form.coachGroups(train)) assert.ok(strings['code.' + type], type);
  }
});

test('the example is today\'s train until it reaches Salem, then tomorrow\'s', () => {
  assert.equal(form.exampleJourney(ist('2026-12-23 17:36')).date, '2026-12-23');
  assert.equal(form.exampleJourney(ist('2026-12-23 17:37')).date, '2026-12-24');
  assert.deepEqual(form.validate(form.exampleJourney(now), now), {});
});
