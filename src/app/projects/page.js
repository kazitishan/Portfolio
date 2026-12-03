import ProjectCard from "@/components/ProjectCard";
import info from "@/data/info.json";

const { projects } = info;

export const metadata = {
  title: `Projects | ${info.profile.name}`,
  description: "Full-stack web apps, APIs, and systems work built with Next.js, Playwright, and more.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() {
  return (
    <main>
      <h1 className="mb-8 text-2xl font-semibold">Projects</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12">
        {[...projects].reverse().map((project, i) => (
          <ProjectCard data={project} key={i} />
        ))}
      </div>
    </main>
  );
}
