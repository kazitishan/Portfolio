"use client";

import { useId, useState } from "react";

function AboutSection({ data }) {
    const [expanded, setExpanded] = useState(false);
    const detailsId = useId();

    const hasBullets = data.bullets?.length > 0;
    const hasAttachments = data.attachments?.length > 0;
    const expandable = hasBullets || hasAttachments;

    const header = (
        <>
            <img src={data.img} alt={data.subtitle} className="w-10 h-10 rounded-full shrink-0" />

            <div className="flex-1 min-w-0 text-left">
                <h3 className="font-medium">{data.title}</h3>
                <p className="text-sm text-neutral-400">{data.subtitle}</p>
                {/* On small screens the date sits under the subtitle; on wider screens it moves to the right */}
                <p className="sm:hidden text-sm text-neutral-500">{data.time_frame}</p>
            </div>

            <span className="hidden sm:block shrink-0 self-start text-sm text-neutral-500">{data.time_frame}</span>
        </>
    );

    return (
        <div className="py-4">
            {expandable ? (
                <button type="button" onClick={() => setExpanded((prev) => !prev)} aria-expanded={expanded} aria-controls={detailsId} className="flex w-full cursor-pointer items-center gap-4">
                    {header}
                    <img src="/icons/chevron.svg" alt="" className={`h-4 w-4 shrink-0 opacity-50 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                </button>
            ) : (
                <div className="flex items-center gap-4">{header}</div>
            )}

            {expandable && (
                <div
                    id={detailsId}
                    inert={!expanded}
                    className={`grid transition-all duration-300 ease-in-out ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                    {/* Details are indented to line up with the title (40px logo + 16px gap) */}
                    <div className="min-h-0 overflow-hidden pl-14 text-sm text-neutral-300">
                        {hasBullets && (
                            <ul className="mt-3 list-disc pl-4 space-y-1">
                                {data.bullets.map((detail, index) => (
                                    <li key={index}>{detail}</li>
                                ))}
                            </ul>
                        )}

                        {hasAttachments && (
                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
                                {data.attachments.map((attachment, index) => (
                                    <a
                                        key={index}
                                        href={attachment.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-neutral-400 hover:text-white transition"
                                    >
                                        {attachment.name} ↗
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export default AboutSection;
