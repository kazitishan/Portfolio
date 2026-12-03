import info from "@/data/info.json";

const { skills } = info;

function Skills() {
    return (
        <section>
            <h2 className="mb-4 text-sm font-medium text-neutral-500">Skills</h2>

            <div className="space-y-5">
                {skills.map(({ category, items }) => (
                    <div key={category}>
                        <h3 className="text-sm font-medium">{category}</h3>

                        <div className="mt-2 flex flex-wrap gap-2">
                            {items.map((item) => (
                                <span key={item} className="rounded-md border border-neutral-800 px-2 py-0.5 text-sm text-neutral-300">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;
