import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SiteLayout from "../SiteLayout.jsx";
import { PROJECTS } from "../data/projects.js";

export function ProjectDetailPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const project = PROJECTS.find((p) => p.id === id);

    if (!project) {
        return (
            <SiteLayout currentPage="projects">
                <section className="content project-detail">
                    <p className="eyebrow">NOT FOUND</p>
                    <h1>Project not found</h1>
                    <p className="intro">
                        We couldn&apos;t find a project with that ID. Head back to browse all projects.
                    </p>
                    <a className="button" href="projects.html">
                        Back to Projects
                    </a>
                </section>
            </SiteLayout>
        );
    }

    return (
        <SiteLayout currentPage="projects">
            <article className="content project-detail">
                <a className="text-link" href="projects.html">
                    ← Back to Projects
                </a>

                <p className="eyebrow" style={{ marginTop: "1.5rem" }}>
                    {project.category} · {project.language} · {project.date}
                </p>
                <h1>{project.title}</h1>
                <p className="intro">{project.description}</p>

                <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    className="project-detail-img"
                />

                <h2>Highlights</h2>
                <ul className="project-highlights">
                    {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

                <a
                    className="button"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    View on GitHub
                </a>
            </article>
        </SiteLayout>
    );
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ProjectDetailPage />
    </StrictMode>
);