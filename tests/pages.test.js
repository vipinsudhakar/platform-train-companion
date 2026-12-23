const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { trains, stations } = require('./load')('data/trains.js', 'data/stations.js');

const root = path.join(__dirname, '..');
const names = ['index.html', 'journey.html', 'stations.html', 'help.html'];
const pages = Object.fromEntries(names.map((name) => [name, fs.readFileSync(path.join(root, name), 'utf8')]));

const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => match[1]);
const text = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

for (const [name, html] of Object.entries(pages)) {
  test(`${name}: ids are unique and everything that points to one finds it`, () => {
    const ids = all(html, /\sid="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length);
    const references = [
      ...all(html, /\sfor="([^"]+)"/g),
      ...all(html, /\shref="#([^"]+)"/g),
      ...all(html, /\saria-(?:labelledby|describedby)="([^"]+)"/g).flatMap((list) => list.split(' ')),
    ];
    for (const id of references) assert.ok(ids.includes(id), `#${id}`);
  });

  test(`${name}: every form control has a label`, () => {
    const labelled = all(html, /<label for="([^"]+)"/g);
    for (const id of all(html, /<(?:input|select)\b[^>]*?\sid="([^"]+)"/g)) assert.ok(labelled.includes(id), id);
  });

  test(`${name}: one h1, and no heading level is skipped`, () => {
    const levels = all(html, /<h([1-6])\b/g).map(Number);
    assert.equal(levels.filter((level) => level === 1).length, 1);
    // The hidden error box on the home page sits before the form, so it counts too.
    levels.forEach((level, i) => assert.ok(i === 0 ? level === 1 : level <= levels[i - 1] + 1));
  });

  test(`${name}: no inline CSS or JS, nothing loaded from elsewhere`, () => {
    assert.doesNotMatch(html, /\sstyle="|<style|\son[a-z]+="|<script(?![^>]*\ssrc=)|type="module"/);
    assert.doesNotMatch(html, /(?:src|href)="(?:https?:)?\/\//);
  });

  test(`${name}: linked files exist`, () => {
    for (const link of all(html, /\s(?:src|href)="([^"#]+)"/g)) assert.ok(fs.existsSync(path.join(root, link)), link);
  });
}

test('the header and footer are the same on every page', () => {
  const part = (html, tag) => html.match(new RegExp(`<${tag} [\\s\\S]*?</${tag}>`))[0].replace(' aria-current="page"', '');
  for (const tag of ['header', 'footer']) {
    assert.equal(new Set(Object.values(pages).map((html) => part(html, tag))).size, 1, tag);
  }
});

test('a translation key always stands for the same English text', () => {
  const seen = {};
  for (const html of Object.values(pages)) {
    for (const [, key, value] of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) {
      assert.ok(value.trim(), `${key} is empty`);
      seen[key] ??= value;
      assert.equal(value, seen[key], key);
    }
  }
});

test('the home page offers exactly the trains we have data for', () => {
  const offered = all(pages['index.html'], /name="train" id="[^"]+" value="(\d+)"/g);
  assert.deepEqual(offered.sort(), Object.keys(trains).sort());
});

for (const train of Object.values(trains)) {
  test(`the ${train.number} timetable matches the data`, () => {
    const table = pages['stations.html'].match(new RegExp(`<table data-train="${train.number}">([\\s\\S]*?)</table>`))[1];
    const rows = all(table.split('<tbody>')[1], /<tr>([\s\S]*?)<\/tr>/g)
      .map((row) => all(row, /<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/g).map(text));
    const time = (clock, day) => (day === 1 ? clock : `${clock} next day`);

    assert.deepEqual(all(table, /data-station="([^"]+)"/g), train.stops.map((stop) => stop.code));
    assert.deepEqual(rows, train.stops.map((stop) => [
      stations[stop.code].en,
      stop.arr ? time(stop.arr, stop.day) : 'Starts here',
      stop.dep ? time(stop.dep, stop.day) : 'Ends here',
      stop.platform ?? 'Not known',
    ]));
  });
}
