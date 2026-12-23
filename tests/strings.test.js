const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { strings, stations, i18n } = require('./load')('data/strings.js', 'data/stations.js', 'i18n.js');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const pages = ['index.html', 'journey.html', 'stations.html', 'help.html'].map(read);
const scripts = fs.readdirSync(path.join(root, 'js')).filter((file) => file.endsWith('.js')).map((file) => read(`js/${file}`));

const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort();

test('every text exists in both languages, with the same blanks to fill', () => {
  for (const [key, { en, ta }] of Object.entries(strings)) {
    assert.ok(en.trim(), `${key} English`);
    assert.match(ta, /[\u0B80-\u0BFF]/, `${key} Tamil`);
    assert.deepEqual(placeholders(ta), placeholders(en), key);
  }
});

test('the English in the HTML matches strings.js', () => {
  for (const html of pages) {
    for (const [, key, text] of html.matchAll(/data-i18n="([^"]+)"[^>]*>([^<]*)</g)) assert.equal(text, strings[key]?.en, key);
    for (const [, text, key] of html.matchAll(/aria-label="([^"]+)" data-i18n-label="([^"]+)"/g)) assert.equal(text, strings[key]?.en, key);
  }
});

test('scripts only ask for text that exists', () => {
  for (const script of scripts) {
    for (const [, key] of script.matchAll(/\bt\('([^']+)'[,)]/g)) assert.ok(strings[key], key);
    for (const [, key] of script.matchAll(/'(error\.\w+)'/g)) assert.ok(strings[key], key);
  }
});

test('no text is left over', () => {
  const everything = [...pages, ...scripts].join('\n');
  for (const key of Object.keys(strings)) {
    const used = everything.includes(`"${key}"`) || everything.includes(`'${key}'`) || key.startsWith('code.');
    assert.ok(used, key);
  }
});

test('train routes and captions use the same Tamil station names as the station list', () => {
  for (const [key, { ta }] of Object.entries(strings)) {
    if (!/^(train\.\d+\.route|table\.\d+\.caption)$/.test(key)) continue;
    assert.ok(ta.includes(stations.CBE.ta) && ta.includes(stations.MAS.ta), key);
  }
});

test('a link chooses the language first, then the saved choice, then English', () => {
  assert.equal(i18n.startingLanguage('?lang=ta', 'en'), 'ta');
  assert.equal(i18n.startingLanguage('?train=12676', 'ta'), 'ta');
  assert.equal(i18n.startingLanguage('?lang=xx', null), 'en');
  assert.equal(i18n.startingLanguage('', 'nonsense'), 'en');
});
