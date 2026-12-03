import AboutSection from "./AboutSection";
import info from "@/data/info.json";

const { experiences } = info;

function Experiences() {
    return (
        <section>
            <h2 className="mb-2 text-sm font-medium text-neutral-500">Experience</h2>

            <div className="divide-y divide-neutral-800">
                {[...experiences].reverse().map((experience, i) => (
                    <AboutSection data={experience} key={i} />
                ))}
            </div>
        </section>
    );
}

export default Experiences;
