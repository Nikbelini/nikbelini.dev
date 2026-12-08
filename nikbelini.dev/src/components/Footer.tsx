import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import { GithubIcon } from "./icons/GithubIcon";


export function Footer() {
    return (
        <footer className="footer">
            <div className="footer-main">
                <div>
                    <h2>Let's build something meaningful.</h2>
                    <p>
                        Open to interesting engineering challenges,
                        research collaboration and meaningful conversations.
                    </p>
                </div>

                <a className="footer-contarct" href={`mailto:${profile.email}`} >
                    Get in touch <ArrowUpRight size={18} />
                </a>
            </div>

            <div className="footer-bottom">
                <span>© {new Date().getFullYear()} Nikita</span>

                <div>
                    <a href={profile.github}>
                        <GithubIcon size={17} /> Github
                    </a>
                </div>

                <a href="#home">Back to top</a>
            </div>
        </footer>
    );
}