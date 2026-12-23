const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', 'css', file), 'utf8');

function coloursIn(css, selector) {
  const block = css.slice(css.indexOf(`${selector} {`)).split('}')[0];
  return Object.fromEntries([...block.matchAll(/--([\w-]+): (#[0-9A-F]{6});/gi)].map(([, name, hex]) => [name, hex]));
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const normal = coloursIn(read('base.css'), ':root');
const high = { ...normal, ...coloursIn(read('modes.css'), '[data-contrast="high"]') };

// 7:1 is the stricter WCAG level (AAA). 3:1 is the rule for lines and shapes.
const textPairs = [
  ['ink', 'page'], ['ink', 'paper'], ['ink', 'board'], ['ink', 'blue-tint'],
  ['ink-soft', 'page'], ['ink-soft', 'paper'], ['ink-soft', 'blue-tint'],
  ['blue', 'page'], ['blue', 'paper'], ['blue', 'blue-tint'],
  ['paper', 'blue'], ['paper', 'blue-dark'], ['paper', 'ink'],
  ['error', 'page'], ['error', 'paper'],
];
const shapePairs = [['line', 'page'], ['line', 'paper']];

for (const [mode, colours] of Object.entries({ normal, high })) {
  test(`${mode} colours: text is at least 7:1, lines at least 3:1`, () => {
    for (const [front, back] of textPairs) {
      const ratio = contrast(colours[front], colours[back]);
      assert.ok(ratio >= 7, `${front} on ${back} is ${ratio.toFixed(2)}:1`);
    }
    for (const [front, back] of shapePairs) {
      const ratio = contrast(colours[front], colours[back]);
      assert.ok(ratio >= 3, `${front} on ${back} is ${ratio.toFixed(2)}:1`);
    }
  });
}
