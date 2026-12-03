import InterestsNav from "@/components/InterestsNav";

export default function InterestsLayout({ children }) {
  return (
    <>
      <InterestsNav />
      {children}
    </>
  );
}
