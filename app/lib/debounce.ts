export function debounce<T extends (...args: any[]) => any>(
    callback: T, delay: number) {

    let timeout: ReturnType<typeof setTimeout>;

    function debounced(...args: Parameters<T>) {
        clearTimeout(timeout);
        timeout = setTimeout(() => callback(...args), delay);
    }
    debounced.cancel = () => clearTimeout(timeout);

    return debounced;
}