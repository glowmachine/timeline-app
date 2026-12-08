export { cn } from "cn"

export function formatDate(date: Date) {
    return date.toUTCString().split(' ').slice(0, 4).join(' ');
}