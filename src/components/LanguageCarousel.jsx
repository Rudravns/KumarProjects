// Import React's useState hook so the component can remember which slide is active
import { useState } from "react";

// Static ES imports tell Vite to bundle these images and give us their final URLs
import c_sharpImg from "../assets/languages/c_sharp.svg.webp";
import javaImg from "../assets/languages/java.svg.webp";
import cppImg from "../assets/languages/cpp.webp";
import pythonImg from "../assets/languages/python.webp";

// Default slide data: each object represents one item in the carousel
const LANGUAGES = [
    { id: "python", name: "Python", image: pythonImg, note: "Neural networks & scripting" },
    { id: "cpp", name: "C++", image: cppImg, note: "Chess engine & performance" },
    { id: "csharp", name: "C#", image: c_sharpImg, note: "Application & game development" },
    { id: "java", name: "Java", image: javaImg, note: "Object-oriented & backend systems" },
];

// Accepts an optional `items` prop; falls back to `LANGUAGES` if none is passed
export function LanguageCarousel({ items = LANGUAGES }) {
    // `index` tracks which slide is currently shown (starts at 0 = first item)
    // `setIndex` updates `index` and triggers a re-render when called
    const [index, setIndex] = useState(0);

    // Guard clause: if `items` is empty, render nothing instead of crashing
    if (!items.length) return null;

    // Go to the previous slide; wrap around to the last item if currently at 0
    const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));

    // Go to the next slide; wrap around to 0 if currently at the last item
    const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

    // Look up the active slide object using the current `index`
    const current = items[index];

    return (
        // Semantic wrapper with an accessible label for screen readers
        <section className="carousel-section" aria-label="Languages used in projects">
            <div className="carousel-header">
                <p className="eyebrow">LANGUAGES &amp; STACK</p>

                {/* Previous / Next arrow buttons */}
                <div className="carousel-controls">
                    {/* type="button" prevents accidental form submission */}
                    <button type="button" className="carousel-btn" onClick={prev} aria-label="Previous language">
                        ‹
                    </button>
                    <button type="button" className="carousel-btn" onClick={next} aria-label="Next language">
                        ›
                    </button>
                </div>
            </div>

            {/* Main display area for the active slide */}
            <div className="carousel-stage">
                <img src={current.image} alt={`${current.name} logo`} className="carousel-image" />
                <div className="carousel-caption">
                    <h2>{current.name}</h2>
                    <p>{current.note}</p>
                </div>
            </div>

            {/* Dot indicators: clicking any dot jumps directly to slide `i` */}
            <div className="carousel-dots" role="tablist" aria-label="Choose language slide">
                {items.map((item, i) => (
                    <button
                        key={item.id} // Unique key helps React track each button efficiently
                        type="button"
                        role="tab"
                        aria-selected={i === index} // Marks the active tab for assistive tech
                        aria-label={item.name}
                        // Add `is-active` class only to the dot matching `index`
                        className={`carousel-dot ${i === index ? "is-active" : ""}`}
                        onClick={() => setIndex(i)}
                    />
                ))}
            </div>
        </section>
    );
}