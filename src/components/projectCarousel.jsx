// Import React's useState hook so the component can remember which slide is active
import { useEffect, useState } from "react";

// Static ES imports tell Vite to bundle these images and give us their final URLs
import chessImg from "../assets/projects/chess.jpg";
import cnnImg from "../assets/projects/CNN.webp";
import jdecodeImg from "../assets/projects/JDecode.png";
import pathfindingImg from "../assets/projects/PATHFINDING.png";
import code211_img from "../assets/projects/code211.png"

// Default slide data: each object represents one project in the carousel
const PROJECTS = [
    {
        id: "chess",
        name: "Chess Engine",
        image: chessImg,
        note: "Interactive chess game and engine project.",
    },
    {
        id: "cnn",
        name: "Convolutional Neural Network",
        image: cnnImg,
        note: "CNN built from scratch in Python for MNIST and image recognition.",
    },
    {
        id: "jdecode",
        name: "JDecode",
        image: jdecodeImg,
        note: "Lightweight Java library for simple JSON parsing and data saving.",
    },
    {
        id: "code211",
        name: "Code211 Website",
        image: code211_img,
        note: "Event website built for the Code211 hackathon at code211.net."
    },
    {
        id: "pathfinding",
        name: "Pathfinder",
        image: pathfindingImg,
        note: "AP Create Task project visualizing pathfinding algorithms.",
    },
];

// Accepts an optional `items` prop; falls back to `PROJECTS` if none is passed
export function ProjectCarousel({ items = PROJECTS }) {
    const [index, setIndex] = useState(0);
    const itemCount = items.length;

    useEffect(() => {
        if (itemCount < 2) return undefined;

        const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
        const timer = window.setInterval(() => {
            if (document.hidden || motionQuery?.matches) return;
            setIndex((currentIndex) => (currentIndex + 1) % itemCount);
        }, 5000);

        return () => window.clearInterval(timer);
    }, [itemCount]);

    if (!items.length) return null;

    const prev = () => setIndex((currentIndex) => (currentIndex - 1 + itemCount) % itemCount);
    const next = () => setIndex((currentIndex) => (currentIndex + 1) % itemCount);
    const currentProject = items[index % itemCount];

    return (
        <section className="carousel-section featured_projects-section" aria-label="Featured projects">
            <div className="carousel-header">
                <h2 className="eyebrow">FEATURED PROJECTS</h2>

                <div className="carousel-controls">
                    <button type="button" className="carousel-btn" onClick={prev} aria-label="Previous project">
                        ‹
                    </button>
                    <button type="button" className="carousel-btn" onClick={next} aria-label="Next project">
                        ›
                    </button>
                </div>
            </div>

            <div className="project-slides" aria-live="off">
                <article className="project-card" key={currentProject.id}>
                    <img src={currentProject.image} alt={`${currentProject.name} preview`} className="carousel-image-projects" />
                    <div className="project-caption">
                        <h3>{currentProject.name}</h3>
                        <p>{currentProject.note}</p>
                    </div>
                </article>
            </div>

            <div className="carousel-dots" role="group" aria-label="Choose featured project">
                {items.map((item, projectIndex) => (
                    <button
                        key={item.id}
                        type="button"
                        aria-pressed={projectIndex === index}
                        aria-label={`Show ${item.name}`}
                        className={`carousel-dot ${projectIndex === index ? "is-active" : ""}`}
                        onClick={() => setIndex(projectIndex)}
                    />
                ))}
            </div>
        </section>
    );
}