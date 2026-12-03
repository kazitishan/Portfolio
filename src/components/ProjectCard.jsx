function ProjectCard({ data }) {
    const links = [
        { name: "Website", href: data.website },
        { name: "Source", href: data.source },
    ].filter((link) => link.href);

    return (
        <article className="flex flex-col">
            <img src={data.img} alt={data.title} className="w-full aspect-video object-cover rounded-lg border border-neutral-800" />

            <h3 className="mt-4 font-medium">{data.title}</h3>
            <p className="mt-1 text-sm text-neutral-400">{data.description}</p>
            <p className="mt-2 text-xs text-neutral-500">{data.technologies.join(" · ")}</p>

            <div className="mt-3 flex gap-4 text-sm">
                {links.map((link) => (
                    <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-neutral-300 hover:text-white transition">
                        {link.name} ↗
                    </a>
                ))}
            </div>
        </article>
    );
}

export default ProjectCard;
