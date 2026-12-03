import InterestsNav from "@/components/InterestsNav";

export default function InterestsLayout({ children }) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">Interests</h1>
      <InterestsNav />
      {children}
    </>
  );
}
