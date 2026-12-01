import { readFile } from '../utils/file.js';

import { countInstances } from '../utils/array.js';

(async () => {
    console.log(await partOne('./01/test.txt')); // 186276
    console.log(await partOne('./01/input.txt'));
    console.log(await partTwo('./01/test.txt')); // 193050
    console.log(await partTwo('./01/input.txt'));
})();

async function partOne(path: string, flip = false): Promise<number> {
    const input = await readFile(path);
    const counts = countInstances(input);
    const countPairs = [...counts.entries()];
    countPairs.sort(([_, a], [__, b]) => (flip ? a - b : b - a));

    const [[a, _a], [b, _b], [c, _c]] = countPairs;

    return parseInt(a) * parseInt(b) * parseInt(c);
}

async function partTwo(path: string): Promise<number> {
    return partOne(path, true);
}
