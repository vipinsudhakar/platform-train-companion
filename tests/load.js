// The site uses plain <script> files, so the tests load them the same way: one shared global.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

globalThis.window = globalThis;

module.exports = function load(...files) {
  for (const file of files) {
    const full = path.join(__dirname, '..', 'js', file);
    vm.runInThisContext(fs.readFileSync(full, 'utf8'), { filename: full });
  }
  return globalThis.Platform;
};
