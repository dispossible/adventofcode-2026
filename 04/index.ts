import { batch } from '../utils/array.js';
import { readFile } from '../utils/file.js';

(async () => {
    console.log(await partOne(['rgbrgbrgbr'])); // 3
    console.log(await partOne(['?rv'])); // 2
    console.log(await partOne(['o??v???y'])); // 5
    console.log(await partOne(['??bg?v??'])); // 4
    console.log(await partOne(['??b?????'])); // 1
    console.log(await partOne(['???????'])); // 1
    console.log(await partOneFile('./04/input.txt'));

    console.log(await partTwo('./04/test.txt')); // 16
    console.log(await partTwo('./04/input.txt'));
})();

async function partOneFile(path: string): Promise<number> {
    const input = await readFile(path);
    return await partOne(input);
}

async function partOne(input: string[]): Promise<number> {
    const masterCodes: string[][] = [];

    for (const barcode of input) {
        const chars = barcode.split('');

        batchSizes: for (let batchSize = 1; batchSize <= chars.length; batchSize++) {
            const chunks = batch(chars, batchSize);

            const masterCode = new Array(batchSize).fill('?');

            for (const chunk of chunks) {
                for (const i in chunk) {
                    if (masterCode[i] === '?' && chunk[i] !== '?') {
                        masterCode[i] = chunk[i];
                    } else if (masterCode[i] === chunk[i]) {
                        continue;
                    } else if (masterCode[i] !== '?' && chunk[i] !== '?') {
                        continue batchSizes;
                    }
                }
            }

            masterCodes.push(masterCode);
            break;
        }
    }

    return masterCodes.reduce((sum, code) => sum + code.length, 0);
}

async function partTwo(path: string): Promise<number> {
    const input = await readFile(path);
    return partOne([input.join('')]);
}
