import { ArrowUpRight, BookOpen, FlaskConical } from "lucide-react";
import { publications } from "../data/publications";


export function Publicsations() {
    return (
        <section className="section" id="research">
            <div className="section-heading">
                <span className="eyebrow">SCIENTIFIC ACTIVITY</span>
                <h2>Research & Publications</h2>
                <p>
                    Research at the intersection of artificial intelligence,
                    computer vision and medical technology.
                </p>
            </div>

            <div className="publication-list">
                {publications.map((publication, index) => (
                    <article className="publication-card" key={publication.title} >
                        <div className="publication-icon">
                            {publication.status == "published"
                                ? <BookOpen size={22} />
                                : <FlaskConical size={22} />}
                        </div>

                        <div className="publication-content">
                            <div className="publication-meta">
                                <span>{publication.year}</span>
                                <span className={publication.status === "published" ? "status-published" : "status-research"}>
                                    {publication.status === "published" ? "PUBLISHED" : "RESEARCH"}
                                </span>
                            </div>

                            <h3>{publication.title}</h3>

                            <p>{publication.description}</p>

                            <div className="publication-venue">
                                {publication.authors} · {publication.venue}
                            </div>

                            {publication.doi && (
                                <a
                                    href={`https://doi.org/${publication.doi}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View publication <ArrowUpRight size={15} />
                                </a>
                            )}
                        </div>
                        <span className="publication-index">
                            0{index + 1}
                        </span>
                    </article>
                ))}
            </div>
        </section>
    );
}