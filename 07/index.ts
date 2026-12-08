import { Position } from '../utils/Array2D.js';
import { readFile } from '../utils/file.js';

(async () => {
    console.log(await partOne('./07/test.txt')); // 10185,13797
    console.log(await partOne('./07/input.txt'));
    console.log(await partTwo('./07/test2.txt')); // 1,1
    console.log(await partTwo('./07/input.txt'));
})();

async function partOne(path: string) {
    const input = await readFile(path);
    const graph = createGraph(input);
    return graph.get('SHOVEL');
}

function createGraph(input: string[]): Map<string, Position> {
    const graph = new Map<string, Position>();

    //Find aliases
    const suffixMap = new Map<string, string[]>();
    for (const instruction of input) {
        const [value, suffix] = instruction.replace(' ', '|').split('|');
        const set = suffixMap.get(suffix) ?? [];
        set.push(value);
        suffixMap.set(suffix, set);
    }
    const aliases = new Map<string, string[]>();
    for (const [_, values] of suffixMap) {
        for (const val of values) {
            aliases.set(val, values);
        }
    }

    const queue = ['START', ...input];
    let hasPlaced = true;

    const setGraphVal = (value: string, pos: Position) => {
        const aliasSet = aliases.get(value) ?? [value];
        for (const alias of aliasSet) {
            graph.set(alias, pos);
        }
        hasPlaced = true;
    };

    while (queue.length > 0) {
        const instruction = queue.shift();

        // A is at 10606,13707
        const isAt = instruction?.match(/^(\w+)\sis\sat\s(\d+),(\d+)$/);
        if (isAt) {
            const [_, value, x, y] = isAt;
            setGraphVal(value, new Position(parseInt(x, 10), parseInt(y, 10)));
            continue;
        }

        // B is +17,-161 from A
        const isFrom = instruction?.match(/^(\w+)\sis\s([+\-]\d+),([+\-]\d+)\sfrom\s(\w+)$/);
        if (isFrom) {
            const [_, value, x, y, a] = isFrom;
            const origin = graph.get(a);
            if (origin) {
                const position = origin.add(new Position(parseInt(x, 10), parseInt(y, 10)));
                setGraphVal(value, position);
                continue;
            }
            const dest = graph.get(value);
            if (dest) {
                const position = dest.add(new Position(parseInt(x, 10) * -1, parseInt(y, 10) * -1));
                setGraphVal(a, position);
                continue;
            }
        }

        // D is between E and B
        const isBetween = instruction?.match(/^(\w+)\sis\sbetween\s(\w+)\sand\s(\w+)$/);
        if (isBetween) {
            const [_, value, a, b] = isBetween;
            const originA = graph.get(a);
            const originB = graph.get(b);
            if (originA && originB) {
                const xFromB = (originA.x - originB.x) / 2;
                const yFromB = (originA.y - originB.y) / 2;
                const position = originB.add(new Position(xFromB, yFromB));
                setGraphVal(value, position);
                continue;
            }
            const dest = graph.get(value);
            if (originA && dest) {
                const xFromA = dest.x - originA.x;
                const yFromA = dest.y - originA.y;
                const position = dest.add(new Position(xFromA, yFromA));
                setGraphVal(b, position);
                continue;
            }
            if (dest && originB) {
                const xFromB = dest.x - originB.x;
                const yFromB = dest.y - originB.y;
                const position = dest.add(new Position(xFromB, yFromB));
                setGraphVal(a, position);
                continue;
            }
        }

        if (instruction === 'START') {
            if (!hasPlaced) {
                break;
            }
            hasPlaced = false;
        }

        if (instruction) {
            queue.push(instruction);
        }
    }

    console.log({ combinable: queue });

    // Rules remaining have to combine
    const knownPoints = new Set(graph.keys());
    const unknownPoints = new Set(aliases.keys().filter(k => !knownPoints.has(k)));

    console.log(queue);

    return graph;
}

async function partTwo(path: string) {
    const input = await readFile(path);
    const graph = createGraph(input);
    console.log(graph);
    return graph.get('X');
}
