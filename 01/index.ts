import { readFile } from '../utils/file.js';
import { Counter } from '../utils/Counter.js';

(async () => {
    console.log(await partOne('./01/test.txt')); // 186276
    console.log(await partOne('./01/input.txt'));
    console.log(await partTwo('./01/test.txt')); // 193050
    console.log(await partTwo('./01/input.txt'));
})();

async function partOne(path: string): Promise<number> {
    const input = await readFile(path);
    return new Counter(input).mostCommon(3).reduce((a, [b]) => a * parseInt(b), 1);
}

async function partTwo(path: string): Promise<number> {
    const input = await readFile(path);
    return new Counter(input).leastCommon(3).reduce((a, [b]) => a * parseInt(b), 1);
}
