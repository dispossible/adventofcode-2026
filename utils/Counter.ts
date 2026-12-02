export class Counter<T> {
    private counts = new Map<T, number>();

    constructor(arr: T[]) {
        this.add(arr);
    }

    static fromString(val: string) {
        return new Counter<string>(val.split(''));
    }

    add(arr: T[]) {
        for (const val of arr) {
            this.addToCount(val, 1);
        }
    }

    sub(arr: T[]) {
        for (const val of arr) {
            this.subFromCount(val, 1);
        }
    }

    getCount(val: T) {
        return this.counts.get(val) ?? 0;
    }

    private sort(reverse = false) {
        return this.entries().toSorted(([_a, a], [_b, b]) => (reverse ? a - b : b - a));
    }

    mostCommon(count = 1) {
        return this.sort().slice(0, count);
    }

    leastCommon(count = 1) {
        return this.sort(true).slice(0, count);
    }

    toMap() {
        return new Map(this.counts);
    }

    toObj() {
        Object.fromEntries(this.counts.entries());
    }

    size() {
        return this.counts.values().reduce((count, val) => count + val, 0);
    }

    addToCount(key: T, amount = 1) {
        const curr = this.counts.get(key) ?? 0;
        if (curr + amount <= 0) {
            this.counts.delete(key);
        } else {
            this.counts.set(key, Math.max(0, curr + amount));
        }
    }

    subFromCount(key: T, amount = 1) {
        this.addToCount(key, amount * -1);
    }

    entries(): [T, number][] {
        return [...this.counts.entries()];
    }
}
