import AboutSection from "./AboutSection";
import info from "@/data/info.json";

const { education } = info;

function Education() {
    return (
        <section>
            <h2 className="mb-2 text-sm font-medium text-neutral-500">Education</h2>

            <div className="divide-y divide-neutral-800">
                {[...education].reverse().map((e, i) => (
                    <AboutSection data={e} key={i} />
                ))}
            </div>
        </section>
    );
}

export default Education;
