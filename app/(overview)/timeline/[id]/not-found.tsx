import { buttonVariants } from "@/components/ui/button";
import { FrownIcon } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex h-full flex-col items-center justify-center gap-2">
            <FrownIcon className="w-10 text-gray-400" />
            <h2 className="text-xl font-semibold">404 Not Found</h2>
            <p>Could not find the requested timeline.</p>
            <a href='/' className={buttonVariants({ variant: "secondary", size: "sm" })}>
                Go Back
            </a>
        </main>
    );
}