import * as fs from 'fs/promises';
import * as path from 'path';
import pkg from './package.json' with { type: 'json' };

for (let day = 1; day < 25; day++) {
    const folderName = day.toString(10).padStart(2, '0');

    const folder = await fs.opendir('./');
    for await (const file of folder) {
        if (file.isDirectory() && file.name === folderName) {
            continue;
        }
    }
    await fs.mkdir(folderName);

    const template = await fs.opendir('./template');
    for await (const file of template) {
        await fs.copyFile(path.join(file.parentPath, file.name), path.join('./', folderName, file.name));
    }

    (pkg.scripts as Record<string, string>)[folderName] = 'npx tsx 01/index.ts';
    fs.writeFile('./package.json', JSON.stringify(pkg, null, 4));

    break;
}
