import info from "@/data/info.json";

const { profile, links } = info;

function Footer() {
    const socials = [
        { name: "LinkedIn", href: links.linkedin, icon: "/icons/linkedin.svg" },
        { name: "GitHub", href: links.github, icon: "/icons/github.svg" },
        { name: "Email", href: `mailto:${profile.email}`, icon: "/icons/email.svg" }
    ];

    return (
        <footer className="border-t border-neutral-800">
            <div className="max-w-3xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-neutral-500">
                <p>© {new Date().getFullYear()} {profile.name}</p>

                <div className="flex gap-4">
                    {socials.map((social) => (
                        <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" className="opacity-60 hover:opacity-100 transition">
                            <img src={social.icon} alt={social.name} className="h-5 w-5" />
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}

export default Footer;
