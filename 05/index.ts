import { readEntireFile } from '../utils/file.js';

(async () => {
    console.log(await partOne('./05/test.txt')); // 4268
    console.log(await partOne('./05/input.txt'));
    console.log(await partTwo('./05/test.txt')); // 35332647
    console.log(await partTwo('./05/input.txt'));
})();

async function partOne(path: string): Promise<number> {
    const input = await readEntireFile(path);
    const instructions = input.split(' ');

    const results = solve(instructions, state => state.sequence.length <= 3);

    return results.values().reduce((sum, val) => sum + val, 0);
}

function calculate(value: number, instruction: string) {
    const ins = instruction.match(/^\[(\d)\]$/);
    if (ins) {
        const num = parseInt(ins[1], 10) ?? 0;
        return value === 0 ? num : parseInt(`${value}${num}`, 10);
    }

    const mult = instruction.match(/^\[\*(\d)\]$/);
    if (mult) {
        const num = parseInt(mult[1], 10) ?? 0;
        return value * num;
    }

    const divide = instruction.match(/^\[\/(\d)\]$/);
    if (divide) {
        const num = parseInt(divide[1], 10) ?? 0;
        return Math.floor(value / num);
    }

    const replace = instruction.match(/^\[(\d)->(\d)\]$/);
    if (replace) {
        const numA = replace[1];
        const numB = replace[2];
        return parseInt(`${value}`.replaceAll(numA, numB), 10);
    }

    if (instruction === '[oct]') {
        return parseInt(value.toString(8), 10);
    }

    if (instruction === '[bksp]') {
        const tempStr = `${value}`;
        if (tempStr.length < 2) {
            return 0;
        }
        return parseInt(tempStr.slice(0, tempStr.length - 1), 10);
    }

    return value;
}

async function partTwo(path: string): Promise<number> {
    const input = await readEntireFile(path);
    const instructions = input.split(' ');

    const results = solve(instructions, state => `${state.calc}`.length <= 4);

    return results.values().reduce((sum, val) => sum + val, 0);
}

type State = {
    sequence: string[];
    calc: number;
};

function solve(instructions: string[], isValid: (state: State) => boolean) {
    const queue: State[] = [];
    const results = new Set<number>();

    do {
        const state = queue.shift();
        for (const instruction of instructions) {
            const newCalc = calculate(state?.calc ?? 0, instruction);
            const newSequence = [...(state?.sequence ?? []), instruction];
            const nextState: State = {
                sequence: newSequence,
                calc: newCalc,
            };
            if (!results.has(newCalc) && isValid(nextState)) {
                queue.push(nextState);
                results.add(newCalc);
            }
        }
    } while (queue.length > 0);

    return results;
}
