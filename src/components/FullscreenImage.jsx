import { useEffect, useRef, useState } from "react";

const noop = () => {};

function FullscreenImage({
    src,
    alt,
    caption,
    className = "",
    containerClassName = "",
    onFullscreenChange = noop,
}) {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [fullscreenError, setFullscreenError] = useState("");
    const containerRef = useRef(null);
    const triggerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const handleFullscreenChange = () => {
            const active = document.fullscreenElement === container;
            setIsFullscreen(active);
            onFullscreenChange(active);
            if (!active) triggerRef.current?.focus();
        };
        const handleEscape = (event) => {
            if (event.key === "Escape" && document.fullscreenElement === container) {
                document.exitFullscreen();
            }
        };

        document.addEventListener("fullscreenchange", handleFullscreenChange);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("fullscreenchange", handleFullscreenChange);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [onFullscreenChange]);

    const toggleFullscreen = () => {
        const container = containerRef.current;
        if (!container) return;

        if (document.fullscreenElement === container) {
            document.exitFullscreen();
            return;
        }

        setFullscreenError("");
        if (!container.requestFullscreen) {
            setFullscreenError("Your browser does not support full-screen mode.");
            return;
        }

        container.requestFullscreen().catch((error) => {
            console.error("Could not enter full-screen mode.", error);
            setFullscreenError("Full-screen mode was blocked by the browser.");
        });
    };

    return (
        <figure
            ref={containerRef}
            className={`fullscreen-image-container ${containerClassName}`}
        >
            <button
                ref={triggerRef}
                type="button"
                className="fullscreen-image-trigger"
                aria-label={isFullscreen ? "Exit full-screen image" : `View full-screen image: ${alt}`}
                onClick={toggleFullscreen}
            >
                <img className={`fullscreen-image-expanded ${className}`} src={src} alt={alt} />
            </button>
            {caption && <figcaption className="project-gallery-caption">{caption}</figcaption>}
            {isFullscreen && (
                <button
                    type="button"
                    className="fullscreen-image-exit"
                    onClick={toggleFullscreen}
                >
                    Exit full screen
                </button>
            )}
            {fullscreenError && <p className="fullscreen-image-error">{fullscreenError}</p>}
        </figure>
    );
}

export default FullscreenImage;
