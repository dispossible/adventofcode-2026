export async function timer(func: () => Promise<unknown>) {
    console.time();
    const out = await func();
    console.timeEnd();
    return out;
}
