const test = require('node:test');
const assert = require('node:assert/strict');
const { trains, stations, time } = require('./load')('data/trains.js', 'data/stations.js', 'time.js');

for (const train of Object.values(trains)) {
  test(`${train.number}: stops run forwards in time and distance`, () => {
    const schedule = time.buildSchedule(train, '2026-12-23');
    assert.equal(schedule[0].arrives, null);
    assert.equal(schedule.at(-1).departs, null);

    let moment = -Infinity;
    schedule.forEach((stop, i) => {
      for (const next of [stop.arrives, stop.departs]) {
        if (next === null) continue;
        assert.ok(next > moment, `${stop.code} is out of order`);
        moment = next;
      }
      if (i > 0) assert.ok(train.stops[i].km > train.stops[i - 1].km, `${stop.code} km`);
    });
  });

  test(`${train.number}: every stop has a name in both languages`, () => {
    for (const { code } of train.stops) {
      assert.ok(stations[code]?.en, `${code} English`);
      assert.match(stations[code].ta, /[\u0B80-\u0BFF]/, `${code} Tamil`);
    }
  });

  test(`${train.number}: engine first, 22 coaches, no coach listed twice`, () => {
    assert.equal(train.coaches[0], 'ENG');
    assert.equal(train.coaches.length, 23);
    const numbered = train.coaches.filter((coach) => /\d/.test(coach));
    assert.equal(new Set(numbered).size, numbered.length);
  });
}

test('the two Cheran Express trains have mirrored coaches', () => {
  assert.deepEqual(trains['12673'].coaches.slice(1), trains['12674'].coaches.slice(1).reverse());
});
