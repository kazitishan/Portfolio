import info from "@/data/info.json";

const { links } = info;

export const metadata = {
  title: `Resume | ${info.profile.name}`,
  description: `Resume of ${info.profile.name}.`,
  alternates: { canonical: "/resume/" },
};

export default function Resume() {
  return (
    <main>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Resume</h1>

        <div className="flex gap-4 text-sm">
          <a href={links.resume} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition">
            Open ↗
          </a>
          <a href={links.resume} download className="text-neutral-400 hover:text-white transition">
            Download
          </a>
        </div>
      </div>

      <object
        data={`${links.resume}#view=FitH`}
        type="application/pdf"
        className="w-full h-[80vh] rounded-lg border border-neutral-800"
      >
        <p className="text-sm p-4 text-neutral-400">
          Your browser can&apos;t display PDFs inline. Use the links above to open or download the resume.
        </p>
      </object>
    </main>
  );
}
