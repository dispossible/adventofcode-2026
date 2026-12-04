import { Counter } from '../utils/Counter.js';
import { readEntireFile } from '../utils/file.js';
import { timer } from '../utils/timer.js';

const route = 'roygbvroygbv';

(async () => {
    console.log(await partOne('obbvb')); // 16
    console.log(await partOne('roygbv')); // 11
    console.log(await partOne('vbgyor')); // 30
    console.log(await partOne('vvvvvv')); // 35
    console.log(await partOneFile('./02/input.txt'));
    console.log(await partTwo('rybryb')); // 32
    console.log(await partTwo('vrvbvg')); // 33
    console.log(await partTwo('groovyyoyo')); // 55
    console.log(await partTwo('roygbvroygbvroygbv')); // 103
    console.log(await partTwoFile('./02/input.txt'));
    console.log(await quickPartTwo('rybryb')); // 32
    console.log(await quickPartTwo('vrvbvg')); // 33
    console.log(await quickPartTwo('groovyyoyo')); // 55
    console.log(await quickPartTwo('roygbvroygbvroygbv')); // 103

    console.log(await timer(async () => partTwo(await readEntireFile('./02/input.txt'))));
    console.log(await timer(async () => quickPartTwo(await readEntireFile('./02/input.txt'))));
})();

async function partOneFile(path: string): Promise<number> {
    const input = await readEntireFile(path);
    return partOne(input);
}

async function partOne(input: string): Promise<number> {
    const steps = input.split('');
    let travelTime = 0;
    let position = 'r';

    for (const step of steps) {
        const pathAhead = route.substring(route.indexOf(position) + 1, route.length);
        travelTime += pathAhead.indexOf(step) + 1;
        position = step;
    }

    return travelTime;
}

async function partTwoFile(path: string): Promise<number> {
    const input = await readEntireFile(path);
    return partTwo(input);
}

async function partTwo(input: string): Promise<number> {
    const counter = Counter.fromString(input);
    let travelTime = 0;
    let position = 'r';

    while (counter.size() > 0) {
        let farthest = position;
        let mostDistance = 0;

        for (const [key] of counter.entries()) {
            const pathAhead = route.substring(route.indexOf(position) + 1, route.length);
            const distance = pathAhead.indexOf(key) + 1;
            if (distance > mostDistance) {
                mostDistance = distance;
                farthest = key;
            }
        }

        travelTime += mostDistance;
        position = farthest;
        counter.subFromCount(farthest, 1);
    }

    return travelTime;
}

async function quickPartTwo(input: string): Promise<number> {
    const counter = Counter.fromString(input);
    let distance = counter.getCount('r') * 6;
    for (const c of ['v', 'b', 'g', 'y', 'o']) {
        distance += counter.getCount(c) * 6 - 1;
    }
    return distance;
}
