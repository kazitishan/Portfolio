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
            className={`p-2 flex flex-col rounded-xl text-card-foreground ${hasDescription ? "cursor-pointer hover:border-gray-400 transition" : ""}`}
        >
            <div className="relative">
                <img src={data.img} alt={data.title} className="rounded-lg w-full aspect-[2/3] object-cover" />

                {hasDescription && (
                    <div className={`absolute inset-0 flex items-center justify-center rounded-lg bg-black/80 p-3 overflow-y-auto transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}>
                        <p className="text-xs">{data.description}</p>
                    </div>
                )}
            </div>

            <h3 className="font-bold text-sm mt-2">{data.title}</h3>
        </Wrapper>
    );
}

export default ShowCard;
