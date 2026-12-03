import Profile from "@/components/Profile";
import Experiences from "@/components/Experiences";
import Education from "@/components/Education";
import Skills from "@/components/Skills";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="flex flex-col gap-14">
      <Profile/>
      <Experiences/>
      <Education/>
      <Skills/>
    </main>
  );
}
