import info from "@/data/info.json";

const { profile, links } = info;

const profileLinks = [
    { name: "LinkedIn", href: links.linkedin },
    { name: "GitHub", href: links.github },
];

function Profile() {
    return (
        <section className="flex items-center gap-5">
            <img src={profile.img} alt="Picture of me" className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shrink-0" />

            <div>
                <h1 className="text-2xl sm:text-3xl font-semibold">{profile.name}</h1>
                <p className="mt-1 text-neutral-400">{profile.title} · {profile.location}</p>

                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                    <a href={`mailto:${profile.email}`} className="text-neutral-400 hover:text-white transition">
                        {profile.email}
                    </a>

                    {profileLinks.map((link) => (
                        <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition">
                            {link.name} ↗
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Profile;
