import { useEffect, useState } from "react";
import FullscreenImage from "./FullscreenImage.jsx";

function ProjectGalleryCarousel({ gallery, projectTitle }) {
    const [index, setIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const imageCount = gallery.length;

    useEffect(() => {
        if (imageCount < 2 || isFullscreen) return undefined;

        const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
        const timer = window.setInterval(() => {
            if (document.hidden || motionQuery?.matches) return;
            setIndex((currentIndex) => (currentIndex + 1) % imageCount);
        }, 5000);

        return () => window.clearInterval(timer);
    }, [imageCount, isFullscreen]);

    if (!imageCount) return null;

    const previous = () => setIndex((currentIndex) => (currentIndex - 1 + imageCount) % imageCount);
    const next = () => setIndex((currentIndex) => (currentIndex + 1) % imageCount);
    const currentImage = gallery[index % imageCount];

    return (
        <section className="project-gallery-carousel" aria-label={`${projectTitle} image gallery`}>
            <h2>In Action</h2>
            <div className="project-gallery-frame">
                <div className="project-gallery-slide" key={currentImage.src}>
                    <FullscreenImage
                        src={currentImage.src}
                        caption={currentImage.caption}
                        className="project-gallery-image"
                        containerClassName="project-gallery-image-container"
                        alt={`${projectTitle}: ${currentImage.caption}`}
                        onFullscreenChange={setIsFullscreen}
                    />
                </div>
            </div>
            <div className="carousel-controls project-gallery-controls">
                <button type="button" className="carousel-btn" onClick={previous} aria-label="Previous image">
                    ‹
                </button>
                <span className="project-gallery-count" aria-hidden="true">
                    {index + 1} / {imageCount}
                </span>
                <button type="button" className="carousel-btn" onClick={next} aria-label="Next image">
                    ›
                </button>
            </div>
            <div className="carousel-dots project-gallery-dots" role="group" aria-label="Choose gallery image">
                {gallery.map((image, imageIndex) => (
                    <button
                        key={image.src}
                        type="button"
                        aria-pressed={imageIndex === index}
                        aria-label={`Show image ${imageIndex + 1}: ${image.caption}`}
                        className={`carousel-dot ${imageIndex === index ? "is-active" : ""}`}
                        onClick={() => setIndex(imageIndex)}
                    />
                ))}
            </div>
        </section>
    );
}

export default ProjectGalleryCarousel;
