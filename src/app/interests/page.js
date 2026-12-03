import info from "@/data/info.json";

export const metadata = {
  title: `Interests | ${info.profile.name}`,
  description: `Things ${info.profile.name} enjoys outside of programming.`,
  alternates: { canonical: "/interests/" },
};

export default function Interests() {
  return (
    <main className="container flex flex-col max-w-full">

    </main>
  );
}
