export default class Array2D<T = string> {
    constructor(private array: T[][]) {}

    static ofSize<T>(w: number, h: number): Array2D<T | undefined> {
        const init = new Array(h).fill(undefined).map(() => new Array<T | undefined>(w).fill(undefined));
        return new Array2D(init);
    }

    get width() {
        return this.array[0]?.length || 0;
    }

    get height() {
        return this.array.length;
    }

    get values() {
        return this.array.map(row => [...row]);
    }

    get(x: number, y: number): T | undefined {
        return this.array[y]?.[x];
    }
    getPosition(position: { x: number; y: number }): T | undefined {
        return this.get(position.x, position.y);
    }

    set(x: number, y: number, value: T): void {
        if (x < this.width && y < this.height) {
            this.array[y][x] = value;
        }
    }
    setPosition(position: { x: number; y: number }, value: T): void {
        this.set(position.x, position.y, value);
    }

    [Symbol.iterator](): Iterator<Array2DValue<T>> {
        let x = 0;
        let y = 0;
        return {
            next: () => {
                if (y >= this.height) {
                    return { done: true, value: undefined };
                }

                const value: Array2DValue<T> = {
                    value: this.array[y][x],
                    position: new Position(x, y),
                };

                x++;
                if (x >= this.width) {
                    x = 0;
                    y++;
                }

                return {
                    done: false,
                    value,
                };
            },
        };
    }

    isOOB(x: number, y: number) {
        return x < 0 || y < 0 || x >= this.width || y >= this.height;
    }

    isOOBPosition({ x, y }: { x: number; y: number }) {
        return this.isOOB(x, y);
    }

    clone(): Array2D<T> {
        return new Array2D(this.values);
    }

    log(formatter: (val: T) => unknown = a => a) {
        console.log(this.array.map(row => row.map(formatter).join('')).join('\n'));
    }

    flipY() {
        return new Array2D(this.array.toReversed());
    }

    flipX() {
        return new Array2D(this.array.map(row => row.toReversed()));
    }

    rotate180() {
        return new Array2D(this.array.map(row => row.toReversed()).toReversed());
    }

    rotate90() {
        const newPoints = new Array(this.width).fill(undefined).map(() => new Array(this.height).fill(undefined));
        for (let y = 0; y < this.height; y++) {
            const newX = this.height - 1 - y;
            for (let x = 0; x < this.width; x++) {
                const newY = x;
                newPoints[newY][newX] = this.array[y][x];
            }
        }
        return new Array2D<T>(newPoints);
    }

    rotate270() {
        return this.rotate180().rotate90();
    }
}

export class Position {
    constructor(
        public readonly x: number,
        public readonly y: number,
    ) {}

    equals(other: Position): boolean {
        return this.x === other.x && this.y === other.y;
    }

    up(amount = 1): Position {
        return new Position(this.x, this.y - amount);
    }

    down(amount = 1): Position {
        return new Position(this.x, this.y + amount);
    }

    left(amount = 1): Position {
        return new Position(this.x - amount, this.y);
    }

    right(amount = 1): Position {
        return new Position(this.x + amount, this.y);
    }

    upLeft(amount = 1): Position {
        return new Position(this.x - amount, this.y - amount);
    }

    upRight(amount = 1): Position {
        return new Position(this.x + amount, this.y - amount);
    }

    downLeft(amount = 1): Position {
        return new Position(this.x - amount, this.y + amount);
    }

    downRight(amount = 1): Position {
        return new Position(this.x + amount, this.y + amount);
    }

    add(pos2: Position) {
        return new Position(this.x + pos2.x, this.y + pos2.y);
    }
}

export type Array2DValue<T> = {
    value: T;
    position: Position;
};
