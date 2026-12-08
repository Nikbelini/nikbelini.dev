import { Activity, GitFork, GitPullRequest, Star, Users } from "lucide-react";
import { useEffect, useState } from "react";

interface Stats {
    username?: string;
    generatedAt?: string;
    totals?: {
        repos?: number;
        stars?: number;
        followers?: number;
        contributions?: number;
        pullRequests?: number;
        issues?: number;
    };

    languages?: Array<{
        name: string;
        percentage: number;
    }>;

    contributions?: Array<{
        date: string;
        count: number;
    }>;
}

const STATS_URL = import.meta.env.VITE_PROFILE_STATS_URL ??
    "https://raw.githubusercontent.com/Nikbelini/github-profile-engine/main/dist/stats.json";

const fallback: Stats = {
    totals: {
        repos: 0,
        stars: 0,
        followers: 0,
        contributions: 0,
        pullRequests: 0,
        issues: 0,
    },
    languages: [],
    contributions: []
};

export function Analytics() {
    const [stats, setStats] = useState<Stats>(fallback);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            try {
                const response = await fetch(STATS_URL, {
                    signal: controller.signal,
                    cache: "no-store"
                });

                if (!response.ok) {
                    throw new Error("Unable to load statistics");
                }

                const data = await response.json() as Stats;
                setStats(data);
            } catch (error) {
                if (error instanceof Error && error.name !== "AbortError") {
                    console.error("Analytics loading failed:", error);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        load();

        return () => controller.abort();
    }, []);

    const totals = stats.totals ?? fallback.totals!;
    const contributionsList = Array.isArray(stats.contributions) 
        ? stats.contributions : [];

    const metrics = [
        {
            name: "Repositories",
            value: totals.repos,
            icon: GitFork,
        },
        {
            name: "Stars",
            value: totals.stars,
            icon: Star,
        },
        {
            name: "Followers",
            value: totals.followers,
            icon: Users,
        },
        {
            name: "Contributions",
            value: totals.contributions,
            icon: Activity,
        },
        {
            name: "Pull Requests",
            value: totals.pullRequests,
            icon: GitPullRequest,
        },
    ];

    const totalContributions = contributionsList.reduce(
        (sum, day) => sum + (day.count || 0),
        0
    );

    return (
        <section className="section" id="analytics">
            <div className="section-heading">
                <span className="eyebrow">LIVE GITHUB DATA</span>
                <h2>Contribution Analytics</h2>
                <p>
                    A closer look at my development activity.
                </p>
            </div>

            <div className="analytics-grid">
                {metrics.map((metric) => {
                    const Icon = metric.icon;

                    return (
                        <article className="metric-card" key={metric.name}>
                            <Icon size={20} />
                            <span>{metric.name}</span>
                            <strong>
                                {loading ? "..." : metric.value ?? 0}
                            </strong>
                        </article>
                    );
                })}
            </div>

            <div className="contribution-card">
                <div className="card-topline">
                    <h3>Contribution Activity</h3>
                    <span>
                        {loading ? "..." : `${totalContributions} contributions`}
                    </span>
                </div>

                <div className="heatmap">
                    {contributionsList.slice(-364).map((day) => {
                        const intensity = Math.min(day.count, 4);

                        return (
                            <div
                                key={day.date}
                                className={`heatmap-cell level-${intensity}`}
                                title={`${day.date}: ${day.count} contributions`}
                            />
                        );
                    })}
                </div>

                <div className="heatmap-legend">
                    <span>Less</span>
                    {[0, 1, 2, 3, 4].map((level) => (
                        <i key={level} className={`level-${level}`} />
                    ))}
                    <span>More</span>
                </div>
            </div>

            <div className="card-topline language-heading">
                <h3>Language Distribution</h3>
            </div>

            <div className="languages">
                {(stats.languages ?? []).map((language, index) => {
                    const percent = language.percentage ?? 0;
                    
                    return (
                        <div className="language-row" key={language.name || index}>
                            <div>
                                <span>{language.name}</span>
                                {/* Используем безопасную переменную percent */}
                                <strong>{percent.toFixed(1)}%</strong>
                            </div>
                            <div className="language-track">
                                <div
                                    className="language-fill"
                                    style={{ width: `${percent}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            <p className="data-updated">
                Source: GitHub GraphQL API ·{" "}
                {stats.generatedAt
                    ? `Updated ${new Date(stats.generatedAt).toLocaleString()}`
                    : "Waiting for statistics"}
            </p>
        </section>
    );
}