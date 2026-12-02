import { Counter } from '../utils/Counter.js';
import { readEntireFile } from '../utils/file.js';

const rawRoute = 'roygbv';
const route = rawRoute.split('');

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
})();

async function partOneFile(path: string): Promise<number> {
    const input = await readEntireFile(path);
    return partOne(input);
}

async function partOne(input: string): Promise<number> {
    const steps = input.split('');

    let moves = 0;
    let totalTravelTime = 0;

    for (const step of steps) {
        let travelTime = 0;

        while (route[moves % route.length] != step || travelTime <= 0) {
            moves++;
            travelTime++;
        }

        totalTravelTime += travelTime;
    }

    return totalTravelTime;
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
            const path = rawRoute + rawRoute;
            const pathAhead = path.substring(path.indexOf(position) + 1, path.length);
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
