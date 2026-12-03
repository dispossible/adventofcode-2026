import chalk from 'chalk';
import Array2D from '../utils/Array2D.js';
import { readFile } from '../utils/file.js';

(async () => {
    console.log(await partOne('./03/test1.txt')); // 1
    console.log(await partOne('./03/test2.txt')); // 2
    console.log(await partOne('./03/test3.txt')); // 5
    console.log(await partOne('./03/input.txt'));

    console.log(await partTwo('./03/test4.txt')); // 1
    console.log(await partTwo('./03/test5.txt')); // 6
    console.log(await partTwo('./03/test6.txt')); // 5
    console.log(await partTwo('./03/test7.txt')); // 196
    console.log(await partTwo('./03/input.txt'));
})();

async function partOne(path: string): Promise<number> {
    const input = await readFile(path);
    const map = new Array2D(input.map(line => line.split('')));
    let count = 0;

    for (const pos of map) {
        if (pos.value === '#') {
            for (let x = pos.position.x + 1; x < map.width; x++) {
                const size = x - pos.position.x;
                if (
                    map.get(x, pos.position.y) === '#' &&
                    map.get(x, pos.position.y + size) === '#' &&
                    map.get(pos.position.x, pos.position.y + size) === '#'
                ) {
                    count++;
                }
            }
        }
    }

    return count;
}

async function partTwo(path: string): Promise<number> {
    const input = await readFile(path);
    const map = new Array2D(input.map(line => line.split('')));
    let count = 0;

    for (const pos of map) {
        if (pos.value === '#') {
            for (let x = pos.position.x + 1; x < map.width + pos.position.x; x++) {
                const size = x - pos.position.x;

                for (let rots = 0; rots < size; rots++) {
                    const trX = x - rots;
                    const trY = pos.position.y + rots;

                    const blX = pos.position.x - rots;
                    const blY = pos.position.y + size - rots;

                    const brX = x - rots * 2;
                    const brY = trY + blY - pos.position.y;

                    if (
                        map.isOOBPosition(pos.position) ||
                        map.isOOB(trX, trY) ||
                        map.isOOB(brX, brY) ||
                        map.isOOB(blX, blY)
                    ) {
                        continue;
                    }

                    // -- Debug logging --
                    /* 
                    const plan = map.clone();
                    plan.setPosition(pos.position, chalk.green(plan.getPosition(pos.position)));
                    plan.set(trX, trY, chalk.red(plan.get(trX, trY)));
                    plan.set(brX, brY, chalk.blueBright(plan.get(brX, brY)));
                    plan.set(blX, blY, chalk.yellow(plan.get(blX, blY)));
                    plan.log();
                    console.log('');
                    await new Promise(res => setTimeout(res, 1000));
                    */

                    if (map.get(trX, trY) === '#' && map.get(brX, brY) === '#' && map.get(blX, blY) === '#') {
                        count++;
                    }
                }
            }
        }
    }

    return count;
}
