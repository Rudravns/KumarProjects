import advancedRaycastingImg from "../../../assets/projects/Adv_Raycasting.png";

export default {
    id: "advanced-raycasting",
    status: "Experimental / Paused",
    title: "Advanced Raycasting",
    category: ["Graphics / Rendering", "Game Development", "Featured"],
    language: "Java / GLSL",
    date: "2026",

    summary:
        "A real-time raycasting renderer featuring textured environments, material mapping, and dynamic shader-based lighting.",

    description:
        "Advanced Raycasting is a real-time rendering experiment built with Java, Jaylib, and GLSL. It extends the classic raycasting approach with textured wall rendering, normal and parallax mapping, and shader-based lighting for walls, floors, and ceilings. The renderer supports multiple point lights and uses GPU shaders to create a more detailed atmosphere than a basic grid-based raycaster. The project is primarily a graphics and rendering demonstration rather than a complete game; its focus is the rendering pipeline, material effects, lighting, and performance.",

    image: advancedRaycastingImg,
    github: "https://github.com/Rudravns/Adv_Raycasting",

    highlights: [
        "Implemented a real-time raycasting renderer in Java",
        "Added textured wall rendering with normal and parallax mapping",
        "Developed GLSL lighting for walls, floors, and ceilings",
        "Supports multiple dynamic point lights",
        "Focused on rendering quality and performance rather than a complete game",
    ],

    gallery: [
        { src: advancedRaycastingImg, caption: "Advanced Raycasting" },
    ],
};
