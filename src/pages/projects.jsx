import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import SiteLayout from "../SiteLayout.jsx";
import { PROJECTS } from "../data/projects.js";

const CATEGORIES = ["All", "Algorithms", "Libraries", "AI / ML", "Games / C++"];

export function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filtered =
        activeCategory === "All"
            ? PROJECTS
            : PROJECTS.filter((p) => p.category === activeCategory);

    return (
        <SiteLayout currentPage="projects">
            <section className="content projects-page">
                <p className="eyebrow">REPOSITORIES &amp; BUILDS</p>
                <h1>Projects</h1>
                <p className="intro">
                    Browse everything I&apos;ve built. Click any project to open its dedicated page.
                </p>

                <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            className={`filter-btn ${activeCategory === cat ? "is-active" : ""}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filtered.map((project) => (
                        <a
                            key={project.id}
                            href={`project.html?id=${project.id}`}
                            className="project-card"
                        >
                            <img src={project.image} alt={`${project.title} preview`} className="project-card-img" />
                            <div className="project-card-body">
                                <div className="project-card-meta">
                                    <span>{project.language}</span>
                                    <span>{project.date}</span>
                                </div>
                                <h2>{project.title}</h2>
                                <p>{project.summary}</p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>
        </SiteLayout>
    );
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ProjectsPage />
    </StrictMode>
);