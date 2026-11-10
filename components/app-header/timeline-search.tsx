import { Input } from "../ui/input";

interface SearchProps {
    searchRef: React.RefObject<HTMLInputElement | null>,
    className?: string,
}
export default function TimelineSearch({ searchRef, className }: SearchProps) {
    return (
        <Input autoFocus placeholder='Search' className='rounded-sm' ref={searchRef} />
    );
}