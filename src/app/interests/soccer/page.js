import info from "@/data/info.json";

export const metadata = {
  title: `Soccer | ${info.profile.name}`,
  description: `${info.profile.name} on soccer and Chelsea FC.`,
  alternates: { canonical: "/interests/soccer/" },
};

export default function Soccer() {
  return (
    <main>
      <img src="/interests/soccer/chelsea.png" alt="Chelsea celebrating the 2020/21 Champions League win" className="w-full aspect-video object-cover rounded-lg border border-neutral-800" />

      <p className="mt-4 text-neutral-400">
        I'm unfortunately a Chelsea fan and have had the displeasure of watching them struggle in recent years.
      </p>
      <p className="mt-4 text-neutral-400">
        But I will always support them. I have seen the club go from winning a Premier League to a Champions League to becoming mid-table mediocrity.
      </p>
      <p className="mt-4 text-neutral-400">
        My favorite Chelsea moment to this day, and a day I'll never forget, is when Chelsea won the 2021 Champions League.
      </p>
    </main>
  );
}
