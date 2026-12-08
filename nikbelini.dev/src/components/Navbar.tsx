import { profile } from "../data/profile";

const links = [
    ["About", "#about"],
    ["Terminal", "#terminal"],
    ["Analytics", "#analytics"],
    ["Skyline", "#skyline"],
    ["Projects", "#projects"],
    ["Research", "#research"],
];

export function Navbar() {
    return (
        <header className="navbar">
            <a className="brand" href="#home">
                <span className="brand-icon">N.</span>
                <span>Nikbelini</span>
            </a>

            <nav>
                {links.map(([name, href]) => (
                    <a key={href} href={href}>
                        {name}
                    </a>
                ))}
            </nav>

            <a
                className="nav-github"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
            >
                GitHib
            </a>
        </header>
    );
}