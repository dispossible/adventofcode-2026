import * as fs from 'fs/promises';
import * as path from 'path';
import pkg from './package.json' with { type: 'json' };

f: for (let day = 1; day < 25; day++) {
    const folderName = day.toString(10).padStart(2, '0');

    const folder = await fs.opendir('./');
    for await (const file of folder) {
        if (file.isDirectory() && file.name === folderName) {
            continue f;
        }
    }
    await fs.mkdir(folderName);

    const template = await fs.opendir('./template');
    for await (const file of template) {
        const dest = path.join('./', folderName, file.name);
        await fs.copyFile(path.join(file.parentPath, file.name), dest);

        if (file.name.endsWith('.ts')) {
            const content = await fs.readFile(dest, { encoding: 'utf-8' });
            await fs.writeFile(dest, content.replaceAll('/00/', `/${folderName}/`), { encoding: 'utf-8' });
        }
    }

    (pkg.scripts as Record<string, string>)[folderName] = `npx tsx ${folderName}/index.ts`;
    fs.writeFile('./package.json', JSON.stringify(pkg, null, 4));

    break;
}
