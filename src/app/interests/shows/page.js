import ShowCard from "@/components/ShowCard";
import info from "@/data/info.json";

const { interests } = info;

export const metadata = {
  title: `Shows | ${info.profile.name}`,
  description: `Shows ${info.profile.name} is watching, has finished, and wants to watch.`,
  alternates: { canonical: "/interests/shows/" },
};

const sections = [
  { title: "Currently Watching", shows: interests["shows-in-progress"] },
  { title: "Finished", shows: [...interests["shows-finished"]].reverse() },
  { title: "Partially Watched", shows: interests["shows-partially-watched"] },
  { title: "Watch List", shows: interests["shows-to-watch"] },
];

export default function Shows() {
  return (
    <main className="flex flex-col gap-12">
      {sections.map(({ title, shows }) => (
        <section key={title}>
          <h2 className="mb-4 text-sm font-medium text-neutral-500">{title}</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {shows.map((show) => (
              <ShowCard data={show} key={show.title} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
