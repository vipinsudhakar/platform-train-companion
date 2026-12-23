const test = require('node:test');
const assert = require('node:assert/strict');
const { trains, time } = require('./load')('data/trains.js', 'time.js');

const ist = (text) => Date.parse(text.replace(' ', 'T') + '+05:30');
const kovai = time.buildSchedule(trains['12676'], '2026-12-23');
const cheran = time.buildSchedule(trains['12674'], '2026-12-23');
const at = (schedule, code) => schedule.findIndex((stop) => stop.code === code);

test('dates and clocks are Indian, whatever the device timezone', () => {
  const original = process.env.TZ;
  try {
    for (const zone of ['America/Los_Angeles', 'Asia/Kolkata', 'Pacific/Auckland']) {
      process.env.TZ = zone;
      assert.equal(time.dateInIndia(Date.parse('2026-12-23T19:00:00Z')), '2026-12-24');
      assert.equal(time.clockInIndia(Date.parse('2026-12-23T19:00:00Z')), '00:30');
      assert.equal(time.momentOf('2026-12-23', 2, '00:25'), ist('2026-12-24 00:25'));
    }
  } finally {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  }
});

test('isValidDate rejects dates that do not exist', () => {
  assert.ok(time.isValidDate('2028-02-29'));
  for (const bad of ['2027-02-29', '2026-13-01', '23-12-2026', '']) assert.ok(!time.isValidDate(bad), bad);
});

test('boarding after midnight means the train started the day before', () => {
  assert.equal(time.startDateFor(trains['12674'], 'ED', '2026-12-24'), '2026-12-23');
  assert.equal(time.startDateFor(trains['12674'], 'TUP', '2026-12-23'), '2026-12-23');
  assert.equal(time.startDateFor(trains['12674'], 'ED', '2027-01-01'), '2026-12-31');
});

test('an unknown station is an error', () => {
  assert.throws(() => time.startDateFor(trains['12674'], 'AB', '2026-12-24'), /No stop AB/);
});

test('position follows the timetable', () => {
  const position = (clock) => time.positionAt(kovai, ist('2026-12-23 ' + clock));
  assert.deepEqual(position('15:00'), { state: 'before', index: 0 });
  assert.deepEqual(position('15:30'), { state: 'between', index: 0 });
  assert.deepEqual(position('15:55'), { state: 'at', index: at(kovai, 'TUP') });
  assert.deepEqual(position('16:00'), { state: 'at', index: at(kovai, 'TUP') });
  assert.deepEqual(position('16:01'), { state: 'between', index: at(kovai, 'TUP') });
  assert.deepEqual(position('22:45'), { state: 'ended', index: at(kovai, 'MAS') });
});

test('position carries on past midnight', () => {
  assert.deepEqual(time.positionAt(cheran, ist('2026-12-24 00:10')), { state: 'between', index: at(cheran, 'TUP') });
  assert.deepEqual(time.positionAt(cheran, ist('2026-12-24 00:27')), { state: 'at', index: at(cheran, 'ED') });
});

test('a delay moves the whole journey later', () => {
  const now = ist('2026-12-23 16:05');
  assert.deepEqual(time.positionAt(kovai, now, 20), { state: 'between', index: 0 });
});

test('tapping a station sets the delay and puts the train there', () => {
  const now = ist('2026-12-23 17:05') + 40 * 1000;
  const delay = time.delayFromTap(kovai, 'ED', now);
  assert.equal(delay, 25);
  assert.deepEqual(time.positionAt(kovai, now, delay, at(kovai, 'ED')), { state: 'at', index: at(kovai, 'ED') });
});

test('arriving early is not a negative delay, and the train stays at the tapped station', () => {
  const now = ist('2026-12-23 16:35');
  const delay = time.delayFromTap(kovai, 'ED', now);
  assert.equal(delay, 0);
  assert.deepEqual(time.positionAt(kovai, now, delay, at(kovai, 'ED')), { state: 'at', index: at(kovai, 'ED') });
});

test('tapping the first station while it is late keeps the train there', () => {
  const now = ist('2026-12-23 15:30') + 10 * 1000;
  const delay = time.delayFromTap(kovai, 'CBE', now);
  assert.equal(delay, 16);
  assert.deepEqual(time.positionAt(kovai, now, delay, 0), { state: 'at', index: 0 });
});

test('tapping the last station ends the journey', () => {
  const now = ist('2026-12-23 22:30');
  assert.deepEqual(time.positionAt(kovai, now, 0, at(kovai, 'MAS')), { state: 'ended', index: at(kovai, 'MAS') });
});
