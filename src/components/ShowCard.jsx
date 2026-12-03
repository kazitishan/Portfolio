"use client";

import { useState } from "react";

function ShowCard({ data }) {
    const [open, setOpen] = useState(false);
    const hasDescription = Boolean(data.description);
    const Wrapper = hasDescription ? "button" : "div";

    return (
        <Wrapper
            type={hasDescription ? "button" : undefined}
            onClick={hasDescription ? () => setOpen(!open) : undefined}
            className={`flex flex-col text-left ${hasDescription ? "cursor-pointer" : ""}`}
        >
            <div className="relative">
                <img src={data.img} alt={data.title} className="w-full aspect-[2/3] object-cover rounded-md border border-neutral-800" />

                {hasDescription && (
                    <div className={`absolute inset-0 flex items-center justify-center rounded-md bg-black/85 p-3 overflow-y-auto transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
                        <p className="text-xs text-neutral-200">{data.description}</p>
                    </div>
                )}
            </div>

            <h3 className="mt-2 text-sm text-neutral-300">{data.title}</h3>
        </Wrapper>
    );
}

export default ShowCard;
