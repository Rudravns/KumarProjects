import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import SiteLayout from "../SiteLayout.jsx";
import { CATEGORIES, PROJECTS } from "../data/projects/index.js";

export function ProjectsPage() {
    const [activeStatus, setActiveStatus] = useState("All");
    const [activeCategory, setActiveCategory] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const statuses = ["All", ...new Set(PROJECTS.map((project) => project.status))];
    const statusProjects =
        activeStatus === "All"
            ? PROJECTS
            : PROJECTS.filter((project) => project.status === activeStatus);
    const categories = CATEGORIES.filter((category) =>
        statusProjects.some((project) => project.category.includes(category)),
    );
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = statusProjects.filter((project) => {
        const matchesCategory =
            activeCategory === "All" || project.category.includes(activeCategory);
        const searchableText = [
            project.title,
            project.summary,
            project.description,
            project.language,
            project.status,
            ...project.category,
        ]
            .filter(Boolean)
            .join(" ")
            .toLowerCase();

        return matchesCategory && searchableText.includes(normalizedQuery);
    });

    return (
        <SiteLayout currentPage="projects">
            <section className="content projects-page">
                <p className="eyebrow">REPOSITORIES &amp; BUILDS</p>
                <h1>Projects</h1>
                <p className="intro">
                    Browse everything I&apos;ve built. Click any project to open its dedicated page.
                </p>

                <div className="project-filter-controls">
                    <label className="project-search">
                        <span>Search projects</span>
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) => setSearchQuery(event.target.value)}
                            placeholder="Search title, description, or category"
                        />
                    </label>

                    <div className="project-filter-group">
                        <p className="project-filter-label" id="status-filter-label">Status</p>
                        <div
                            className="project-filter-buttons"
                            role="group"
                            aria-labelledby="status-filter-label"
                        >
                            {statuses.map((status) => (
                                <button
                                    key={status}
                                    type="button"
                                    className={`filter-btn ${activeStatus === status ? "is-active" : ""}`}
                                    aria-pressed={activeStatus === status}
                                    onClick={() => {
                                        setActiveStatus(status);
                                        setActiveCategory("All");
                                    }}
                                >
                                    {status === "All" ? "All projects" : status}
                                </button>
                            ))}
                        </div>

                        <div className="project-filter-group category-filter-group">
                            <p className="project-filter-label" id="category-filter-label">Category</p>
                            <div
                                className="project-filter-buttons"
                                role="group"
                                aria-labelledby="category-filter-label"
                            >
                                {["All", ...categories].map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        className={`filter-btn ${activeCategory === category ? "is-active" : ""}`}
                                        aria-pressed={activeCategory === category}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category === "All" ? "All categories" : category}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {filtered.length > 0 ? (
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
                ) : (
                    <p className="empty-project-results">No projects match your search and filters.</p>
                )}
            </section>
        </SiteLayout>
    );
}

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ProjectsPage />
    </StrictMode>
);