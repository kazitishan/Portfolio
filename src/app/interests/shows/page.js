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
  { title: "Watch List", shows: interests["shows-to-watch"] },
];

export default function Shows() {
  return (
    <main className="container flex flex-col max-w-full">
      {sections.map(({ title, shows }) => (
        <div key={title} className="m-4">
          <h2 className="mb-2 font-semibold">{title}</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {shows.map((show) => (
              <ShowCard data={show} key={show.title} />
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}
