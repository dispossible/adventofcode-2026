import { readFile } from '../utils/file.js';

(async () => {
    console.log(await partOne('./08/test.txt')); // dceacbed
    console.log(await partOne('./08/input.txt'));
    console.log(await partTwo('./08/test.txt')); // edebcaac
    console.log(await partTwo('./08/input.txt'));
})();

async function partOne(path: string): Promise<string> {
    const input = await readFile(path);
    const [seed, start, length] = input.map(line => line.split(': ')[1]);
    return findPassword(seed, parseInt(start, 10), parseInt(length, 10));
}

function findPassword(seed: string, start: number, length: number): string {
    const reqSize = start + length;

    let sequence = seed;
    for (let i = 0; sequence.length < reqSize; i++) {
        sequence = extendPass(sequence, i);
    }

    return sequence.substring(start - 1, reqSize - 1);
}

function extendPass(sequence: string, i: number) {
    const clip = sequence
        .substring(i, i + i + 1)
        .split('')
        .reverse()
        .join('');
    return sequence + clip;
}

async function partTwo(path: string): Promise<string> {
    const input = await readFile(path);
    const [seed, start, length] = input.map(line => line.split(': ')[1]);

    return findPassword2(seed, parseInt(start, 10) + 100000000000000, parseInt(length, 10));
}

function findPassword2(seed: string, start: number, length: number): string {
    let output = '';
    for (let i = start - 1; i < start + length - 1; i++) {
        let char: number | string = i;
        while (typeof char === 'number') {
            char = traceIndexToSeedIndex(seed, char);
        }
        output += char;
    }
    return output;
}

// 00000122333444455555 N
// 01234567890123456789 i
//              ^       i=13 offset=5 (N=4)
// -----012345678901234 i - offset
//              ^       offsetI = 8

//       _______
//      V       |
// -----122333444455555
// 01234567890123456789 i
// -----012345678901234 i - offset
//     ^^^^   ^^^^      <7

//     ______
//    V      |
// -----122333444455555
// 01234567890123456789 i
// -----012345678901234 i - offset
//    ^^^  ^^^      <7

//     ______
//    V      |
// -----122333444455555
// 01234567890123456789 i
// -----012345678901234 i - offset
//  ^^   ^^      <7

function traceIndexToSeedIndex(seed: string, i: number) {
    const offset = seed.length;
    if (offset > i) {
        return seed[i];
    }

    const offsetI = i - offset;

    const n = Math.round(Math.sqrt(2 * (offsetI + 1)));
    const startN = (n * (n - 1)) / 2 + offset;
    const end = n + n - 1; //exclusive
    const charPos = i - startN;

    const startPos = end - charPos - 1;

    return startPos;
}
