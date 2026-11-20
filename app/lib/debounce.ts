export function debounce<T extends (...args: any[]) => any>(
    callback: T, delay: number) {

    let id: ReturnType<typeof setTimeout>;

    return function (...args: Parameters<T>) {
        clearTimeout(id);
        id = setTimeout(() => callback(...args), delay);
    }
}