import ShowCard from "@/components/ShowCard";
import info from "@/data/info.json";

const { interests } = info;

export const metadata = {
  title: `Games | ${info.profile.name}`,
  description: `Games ${info.profile.name} is playing and has played.`,
  alternates: { canonical: "/interests/games/" },
};

export default function Games() {
  return (
    <main className="flex flex-col gap-12">
      <section>
        <h2 className="mb-4 text-sm font-medium text-neutral-500">Currently Playing</h2>

        {interests["games-in-progress"].map((game) => (
          <div key={game.title}>
            <img src={game.img} alt={game.title} className="w-full aspect-video object-cover rounded-lg border border-neutral-800" />
            <h3 className="mt-3 text-lg font-medium">{game.title}</h3>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-sm font-medium text-neutral-500">Played</h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {interests.games.map((game) => (
            <ShowCard data={game} key={game.title} />
          ))}
        </div>
      </section>
    </main>
  );
}
