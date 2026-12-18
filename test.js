import fs from 'node:fs/promises';
import test from 'node:test';
import Stylesheet from './scripts/stylesheet.js';

const STYLE_FILE = new URL('./index.css', import.meta.url);
const SCRIPT_FILE = new URL('./index.js', import.meta.url);

test('stringify', async (t) => {
  const css = await fs.readFile(STYLE_FILE, 'utf8');
  const { default: jsData } = await import(SCRIPT_FILE);
  const stylesheet = new Stylesheet(css);

  t.assert.deepEqual(
    jsData,
    // eslint-disable-next-line unicorn/prefer-structured-clone
    JSON.parse(JSON.stringify(stylesheet)),
  );
});
