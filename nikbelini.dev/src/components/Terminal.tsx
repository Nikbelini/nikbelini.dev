import { TerminalIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { publications } from "../data/publications";


interface Entry {
    command: string;
    output: string[];
}

const commands: Record<string, () => string[]> = {
    help: () => [
        "Available commands:",
        "  help       Show available commands",
        "  whoami     Display identity",
        "  about      About Nikita",
        "  skills     Technology stack",
        "  projects   Featured projects",
        "  research   Scientific activity",
        "  github     GitHub profile",
        "  contact    Contact information",
        "  clear      Clear terminal",
    ],

    whoami: () => [
        profile.name,
        profile.role,
        profile.university,
    ],

    about: () => [
        profile.description,
        "",
        "Research interests:",
        ...profile.interests.map((item) => `    - ${item}`),
    ],

    skills: () => [
        "Languages: " + profile.technologies.languages.join(", "),
        "AI/ML: " + profile.technologies.ai.join(", "),
        "Backend: " + profile.technologies.backend.join(", "),
        "Infrastructure: " +
        profile.technologies.infrastructure.join(", "),
    ],

    projects: () => [
        ...projects.map(
            (project, index) =>
                `${index + 1}. ${project.name} — ${project.tags?.join(", ")}`
        ),
    ],

    research: () => [
        ...publications.map(
            (item) => `[${item.status.toUpperCase()}] ${item.title}`
        ),
    ],

    github: () => [
        "GitHub: " + profile.github,
        "Website: " + profile.website,
    ],

    contact: () => [
        "GitHub: " + profile.github,
    ],
};

export function Terminal() {
    const [history, setHistory] = useState<Entry[]>([
        {
            command: "system",
            output: [
                "Welcome to Nikbelini Interactive Terminal.",
                "Personal portfolio shell v1.0.0",
                "Type `help` to see available commands."
            ],
        },
    ]);

    const [input, setInput] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [history]);

    function execute() {
        const command = input.trim().toLowerCase();

        if (!command) return;

        if (command == "clear") {
            setHistory([]);
            setInput("");
            return;
        }

        const handler = commands[command];

        const output = handler ? handler() : [`Command not found: ${command}`, "Type 'help' for available commands."];

        setHistory((previous) => [
            ...previous,
            { command, output },
        ]);

        setInput("");
    }

    return (
        <section className="section" id="terminal">
            <div className="section-heading">
                <span className="eyebrow">INTERACTIVE EXPERIENCE</span>
                <h2>System Terminal</h2>
                <p>Explore my profile using the command line.</p>
            </div>

            <div className="terminal-window" onClick={() => inputRef.current?.focus()}>
                <div className="terminal-header">
                    <div className="terminal-dots">
                        <i />
                        <i />
                        <i />
                    </div>

                    <div className="terminal-title">
                        <TerminalIcon size={14} />
                        nikbelini@portfolio ~
                    </div>

                    <span className="terminal-status"> ONLINE</span>
                </div>

                <div className="terminal-body">
                    {history.map((entry, index) => (
                        <div className="terminal-entry" key={index}>
                            {entry.command !== "system" && (
                                <div className="terminal-command">
                                    <span>nikbelini@dev</span>
                                    <span>:</span>
                                    <span className="terminal-path">~</span>
                                    <span>$</span>
                                    {entry.command}
                                </div>
                            )}

                            {entry.output.map((line, lineIndex) => (
                                <div className="terminal-output" key={lineIndex}>
                                    {line}
                                </div>
                            ))}
                        </div>
                    ))}

                    <form className="terminal-input-row" onSubmit={(event) => {
                        event.preventDefault();
                        execute();
                    }} >
                        <span>nikbelini@dev</span>
                        <span className="terminal-path">~</span>
                        <span>$</span>

                        <input 
                            ref={inputRef} 
                            value={input} 
                            onChange={(event) => setInput(event.target.value)} 
                            autoComplete="off" 
                            spellCheck={false}
                            aria-label="Terminal command"
                            placeholder="type a command..."
                        />
                    </form>

                    <div ref={bottomRef} />
                </div>
            </div>
        </section>
    )


}