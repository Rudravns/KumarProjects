import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SiteLayout from "../SiteLayout.jsx";
import FullscreenImage from "../components/FullscreenImage.jsx";
import ProjectGalleryCarousel from "../components/ProjectGalleryCarousel.jsx";
import { PROJECTS } from "../data/projects/index.js";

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

                <div className="project-detail-overview">
                    <div className="project-detail-copy">
                        <p className="eyebrow project-detail-meta">
                            {project.category.join(" · ")} · {project.language} · {project.date}
                        </p>
                        <h1>{project.title}</h1>
                        <p className="intro project-detail-description">{project.description}</p>
                    </div>
                    {project.gallery?.length > 0 ? (
                        <ProjectGalleryCarousel gallery={project.gallery} projectTitle={project.title} />
                    ) : (
                        <FullscreenImage
                            src={project.image}
                            alt={`${project.title} preview`}
                            className="project-detail-img"
                        />
                    )}
                </div>

                <h2>Highlights</h2>
                <ul className="project-highlights">
                    {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
                <div className="project-detail-links">
                    {project.github && (
                        <a
                            className="button"
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View on GitHub
                        </a>
                    )}
                    {project.itch && (
                        <a
                            className="button"
                            href={project.itch}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View on Itch.io
                        </a>
                    )}
                    {project.projectUrl && (
                        <a
                            className="button"
                            href={project.projectUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            View the website
                        </a>
                    )}
                </div>
            </article>
        </SiteLayout>
    );
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ProjectDetailPage />
    </StrictMode>
);