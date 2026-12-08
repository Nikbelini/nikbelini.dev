import { ArrowDown, ExternalLink } from "lucide-react";
import { profile } from "../data/profile"
import { GithubIcon } from "./icons/GithubIcon";

export function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <div className="availability">
                    <span className="availability-dot" />
                    SOFTWARE ENGINEER & AI/ML RESEARCHER
                </div>

                <p className="eyebrow">HELLO, WORLD. I'M</p>

                <h1>
                    Nikita
                </h1>
                <h2>{profile.role}</h2>

                <p className="hero-description">
                    {profile.description}
                </p>

                <div className="hero-buttons">
                    <a href="#projects" className="primary-button">
                        Explore my work <ExternalLink size={16} />
                    </a>

                    <a href={profile.github} className="secondary-button">
                        <GithubIcon size={17} /> GitHub
                    </a>
                </div>

                <div className="hero-university">
                    <span>EDUCATION</span>
                    <strong>{profile.university}</strong>
                </div>
            </div>

            <div className="hero-visual">
                <div className="orb orb-one" />
                <div className="orb orb-two" />

                <div className="hero-card">
                    <span className="card-label">CURRENT FOCUS</span>
                    <h3>Intelligent Systems</h3>
                    <p>
                        Artificial Intelligence
                        <br />
                        Computer Vision
                        <br />
                        Medical Decision Support
                    </p>
                    <div className="card-footer">
                        <span className="availability-dot" />
                        Building something meaningful
                    </div>
                </div>

                <div className="floating-code">
                    <span>01</span> model.train()
                    <br />
                    <span>02</span> system.deploy()
                    <br />
                    <span>03</span> research.repeat()
                </div>
            </div>

            <a href="#about" className="scroll-indicator">
                <ArrowDown size={18} />
                SCROLL TO EXPLORE
            </a>
        </section>
    );
}
