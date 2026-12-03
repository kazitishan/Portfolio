"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import info from "@/data/info.json";

const subpages = info.pages.find((page) => page.href === "/interests")?.subpages ?? [];

function InterestsNav() {
    const pathname = usePathname().replace(/\/$/, "");

    return (
        <nav className="mb-8 flex gap-6 border-b border-neutral-800">
            {subpages.map((page) => (
                <Link
                    key={page.href}
                    href={page.href}
                    className={`-mb-px border-b pb-3 text-sm transition ${pathname === page.href ? "border-white text-white" : "border-transparent text-neutral-400 hover:text-white"}`}
                >
                    {page.name}
                </Link>
            ))}
        </nav>
    );
}

export default InterestsNav;
