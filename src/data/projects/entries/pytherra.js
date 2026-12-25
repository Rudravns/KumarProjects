import pytherraImg from "../../../assets/projects/Pytherra.png";

export default {
    id: "pytherra",
    status: "In progress",
    title: "Pytherra",
    category: ["Game Development", "Procedural Generation"],
    language: "Python / Pygame CE",
    date: "2026",

    summary:
        "A 2D sandbox and terrain-exploration project featuring procedural worlds, chunk-based loading, and interactive block systems.",

    description:
        "Pytherra is an in-progress 2D sandbox project built with Python and Pygame CE. It combines procedural terrain generation with a chunk-based world system and player interaction. Implemented systems include world rendering and loading, player movement and collision, inventory management, crafting, and block placement and breaking. The project explores how a large procedural world can be divided into manageable regions while maintaining responsive rendering and interaction.",

    image: pytherraImg,
    github: "https://github.com/Rudravns/Pytherra",

    highlights: [
        "Developed procedural terrain generation",
        "Implemented chunk-based world organization and loading",
        "Built player movement, camera, and collision systems",
        "Added inventory and crafting functionality",
        "Implemented interactive block placement and breaking",
    ],

    gallery: [
        { src: pytherraImg, caption: "Pytherra" },
    ],
};
