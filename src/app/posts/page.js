import Link from "next/link";
import info from "@/data/info.json";

const { posts } = info;

export const metadata = {
  title: `Posts | ${info.profile.name}`,
  description: `Writing by ${info.profile.name}.`,
  alternates: { canonical: "/posts/" },
};

export default function Posts() {
  return (
    <main>
      <h1 className="mb-8 text-2xl font-semibold">Posts</h1>

      <ul className="flex flex-col divide-y divide-neutral-800 border-y border-neutral-800">
        {[...posts].reverse().map((post) => (
          <li key={post.href}>
            <Link href={post.href} className="group block py-5">
              <p className="text-xs text-neutral-500">{post.date}</p>
              <h2 className="mt-1 font-medium text-neutral-200 group-hover:text-white transition">{post.title}</h2>
              {post.content && <p className="mt-1 text-sm text-neutral-400">{post.content}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
