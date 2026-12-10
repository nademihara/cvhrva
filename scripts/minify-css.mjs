import { readFile, writeFile } from 'node:fs/promises';
import { transform } from 'lightningcss';

const filename = new URL('../build/css/style.css', import.meta.url);
const source = await readFile(filename);
const result = transform({
    filename: 'style.css',
    code: source,
    minify: true,
});

await writeFile(filename, result.code);

const saved = source.length - result.code.length;
console.log(`Minified CSS: ${source.length} -> ${result.code.length} bytes (-${saved} bytes)`);
