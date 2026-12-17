import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const roots = ['src', 'test'];

/** Inserta una línea en blanco tras el `{` de apertura de una clase. */
function padClassBodies(source) {
    return source.replace(
        /(export\s+class\s+[^{]+\{)\n([ \t]+\S)/g,
        '$1\n\n$2',
    );
}

async function collectTsFiles(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    const files = [];

    for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...(await collectTsFiles(fullPath)));
        } else if (entry.isFile() && entry.name.endsWith('.ts')) {
            files.push(fullPath);
        }
    }

    return files;
}

const cwd = process.cwd();
let changed = 0;

for (const root of roots) {
    const absRoot = path.join(cwd, root);
    let files = [];
    try {
        files = await collectTsFiles(absRoot);
    } catch {
        continue;
    }

    for (const file of files) {
        const before = await readFile(file, 'utf8');
        const after = padClassBodies(before);
        if (after !== before) {
            await writeFile(file, after, 'utf8');
            changed += 1;
            console.log(path.relative(cwd, file));
        }
    }
}

console.log(`pad-class-bodies: ${changed} file(s) updated`);
