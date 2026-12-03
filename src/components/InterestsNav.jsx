import Link from "next/link";
import info from "@/data/info.json";

const subpages = info.pages.find((page) => page.href === "/interests")?.subpages ?? [];

const linkClass = "flex items-center text-white text-base px-2 py-2 rounded hover:bg-white/10 transition font-bold";

function InterestsNav() {
    return (
        <nav className="px-4 flex gap-1 items-center">
            {subpages.map((page) => (
                <Link key={page.href} href={page.href} className={linkClass}>
                    {page.name}
                </Link>
            ))}
        </nav>
    );
}

export default InterestsNav;
