import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { transform } from 'lightningcss';

const buildCss = new URL('../build/css/style.css', import.meta.url);
const vercelCss = new URL('../.vercel/output/static/css/style.css', import.meta.url);
const candidates = process.env.VERCEL ? [vercelCss, buildCss] : [buildCss, vercelCss];

const filename = candidates.find((candidate) => existsSync(candidate));

if (!filename) {
    const checked = candidates.map((candidate) => candidate.pathname).join(', ');
    throw new Error(`Could not find built CSS. Checked: ${checked}`);
}

const source = await readFile(filename);
const result = transform({
    filename: 'style.css',
    code: source,
    minify: true,
});

await writeFile(filename, result.code);

const saved = source.length - result.code.length;
console.log(`Minified CSS: ${source.length} -> ${result.code.length} bytes (-${saved} bytes)`);
