import Array2D, { Position } from '../utils/Array2D.js';
import { readFile } from '../utils/file.js';

(async () => {
    console.log(await partOne('./06/test.txt')); // 6
    console.log(await partOne('./06/input.txt'));

    const testPos1 = new Position(11, 20);
    const testPos2 = new Position(10, 22);
    const testPos3 = new Position(12, 20);
    console.log(await partTwo('./06/test.txt', testPos1, testPos2, testPos3, 7)); // 12,22

    const pos1 = new Position(47, 30);
    const pos2 = new Position(29, 59);
    const pos3 = new Position(56, 35);
    console.log(await partTwo('./06/input.txt', pos1, pos2, pos3, 2026));
})();

async function partOne(path: string) {
    const input = await readFile(path);
    const map = construct(input);

    return map.get(Math.floor(map.width / 2), Math.floor(map.height / 2))?.value;
}

type Piece = {
    value: number;
    links: Piece[];
};

function construct(input: string[]) {
    const pieces = new Map<number, Piece>();

    for (const line of input) {
        const [rootStr, linksStr] = line.split('-');
        const linkIds = linksStr.split(',');

        const value = parseInt(rootStr, 10);

        if (!pieces.has(value)) {
            pieces.set(value, {
                value,
                links: [],
            });
        }
        const piece = pieces.get(value)!;

        for (const linkId of linkIds) {
            const link = parseInt(linkId, 10);
            if (!pieces.has(link)) {
                pieces.set(link, {
                    value: link,
                    links: [piece],
                });
            } else {
                pieces.get(link)?.links.push(piece);
            }
            piece.links.push(pieces.get(link)!);
        }
    }

    const corners: Piece[] = [];
    const edges: Piece[] = [];
    const centers: Piece[] = [];
    const placed = new Set<number>();

    for (const [val, piece] of pieces) {
        if (piece.links.length === 2) {
            corners.push(piece);
        } else if (piece.links.length === 3) {
            edges.push(piece);
        } else if (piece.links.length === 4) {
            centers.push(piece);
        } else {
            throw new Error('Invalid amount of connections');
        }
    }

    const size = Math.sqrt(pieces.size);
    const map = Array2D.ofSize<Piece>(size, size);

    map.set(0, 0, corners[0]);
    placed.add(corners[0].value);

    for (const { position, value } of map) {
        if (value) {
            continue;
        }

        const hasUp = !map.isOOBPosition(position.up());
        const hasLeft = !map.isOOBPosition(position.left());
        const hasDown = !map.isOOBPosition(position.down());
        const hasRight = !map.isOOBPosition(position.right());

        const isEdge = !hasUp || !hasLeft || !hasDown || !hasRight;
        const isCorner = (!hasUp && !hasRight) || (!hasLeft && !hasDown) || (!hasRight && !hasDown);

        const searchSet = isCorner ? corners : isEdge ? edges : centers;

        const linksToFind: number[] = [];
        if (hasUp) {
            linksToFind.push(map.getPosition(position.up())!.value);
        }
        if (hasLeft) {
            linksToFind.push(map.getPosition(position.left())!.value);
        }

        const nextPiece = searchSet.find(
            piece =>
                linksToFind.every(linkToFind => piece.links.some(link => link.value === linkToFind)) &&
                !placed.has(piece.value),
        );

        if (!nextPiece) throw new Error('Unable to find piece');

        map.setPosition(position, nextPiece);
        placed.add(nextPiece.value);
    }

    return map;
}

async function partTwo(path: string, pos1: Position, pos2: Position, pos3: Position, target: number) {
    const input = await readFile(path);
    const map = construct(input);

    // No rotation
    const mapLookup = mapToLookup(map);
    if (isCorrect(map, mapLookup, pos1, pos2, pos3)) {
        return getOffsetPosition(mapLookup, pos1, target);
    }

    // flipY
    const flipYMap = map.flipY();
    const flipYLookup = mapToLookup(flipYMap);
    if (isCorrect(flipYMap, flipYLookup, pos1, pos2, pos3)) {
        return getOffsetPosition(flipYLookup, pos1, target);
    }

    //flipX
    const flipXMap = map.flipX();
    const flipXLookup = mapToLookup(flipXMap);
    if (isCorrect(flipXMap, flipXLookup, pos1, pos2, pos3)) {
        return getOffsetPosition(flipXLookup, pos1, target);
    }

    // 180 deg
    const flipMap = map.rotate180();
    const flipLookup = mapToLookup(flipMap);
    if (isCorrect(flipMap, flipLookup, pos1, pos2, pos3)) {
        return getOffsetPosition(flipLookup, pos1, target);
    }

    // 90 deg
    const rotate1Map = map.rotate90();
    const rotate1Lookup = mapToLookup(rotate1Map);
    if (isCorrect(rotate1Map, rotate1Lookup, pos1, pos2, pos3)) {
        return getOffsetPosition(rotate1Lookup, pos1, target);
    }

    // 270 deg
    const rotate2Map = map.rotate270();
    const rotate2Lookup = mapToLookup(rotate2Map);
    if (isCorrect(rotate2Map, rotate2Lookup, pos1, pos2, pos3)) {
        return getOffsetPosition(rotate2Lookup, pos1, target);
    }

    // flipY + 90 deg
    const rotate3Map = map.flipY().rotate90();
    const rotate3Lookup = mapToLookup(rotate3Map);
    if (isCorrect(rotate3Map, rotate3Lookup, pos1, pos2, pos3)) {
        return getOffsetPosition(rotate3Lookup, pos1, target);
    }

    // flipX + 90 deg
    const rotate4Map = map.flipX().rotate90();
    const rotate4Lookup = mapToLookup(rotate4Map);
    if (isCorrect(rotate4Map, rotate4Lookup, pos1, pos2, pos3)) {
        return getOffsetPosition(rotate4Lookup, pos1, target);
    }

    return 0;
}

function mapToLookup(map: Array2D<Piece | undefined>) {
    const mapLookup = new Map<number, Position>();
    for (const { value, position } of map) {
        mapLookup.set(value!.value, position);
    }
    return mapLookup;
}

function getOffsetPosition(mapLookup: Map<number, Position>, pos1: Position, target: number) {
    const offsetX = pos1.x - (mapLookup.get(1)?.x ?? 0);
    const offsetY = pos1.y - (mapLookup.get(1)?.y ?? 0);
    return new Position((mapLookup.get(target)?.x ?? 0) + offsetX, (mapLookup.get(target)?.y ?? 0) + offsetY);
}

function isCorrect(
    map: Array2D<Piece | undefined>,
    mapLookup: Map<number, Position>,
    pos1: Position,
    pos2: Position,
    pos3: Position,
): boolean {
    // Debug
    // console.log(' ');
    // map.log(v => v?.value);

    const offsetX = pos1.x - (mapLookup.get(1)?.x ?? 0);
    const offsetY = pos1.y - (mapLookup.get(1)?.y ?? 0);

    const new2X = (mapLookup.get(2)?.x ?? 0) + offsetX;
    const new2Y = (mapLookup.get(2)?.y ?? 0) + offsetY;
    if (new2X !== pos2.x || new2Y !== pos2.y) {
        return false;
    }

    const new3X = (mapLookup.get(3)?.x ?? 0) + offsetX;
    const new3Y = (mapLookup.get(3)?.y ?? 0) + offsetY;
    if (new3X !== pos3.x || new3Y !== pos3.y) {
        return false;
    }

    return true;
}
