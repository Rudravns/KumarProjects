import triforgeImg from "../../../assets/projects/Triforge.png";

export default {
    id: "triforge",
    status: "In progress",
    title: "Triforge",
    category: ["Game Development", "Graphics / Rendering", "Libraries", "Featured"],
    language: "C++ / C# / Python",
    date: "2026",

    summary:
        "A hybrid game-engine and rendering framework combining a native C++ backend, C# graphics layer, and Python-facing scripting interface.",

    description:
        "Triforge is an in-progress game-engine and rendering framework built around a multi-language architecture. The project separates lower-level native functionality from graphics and scripting layers, using C++ for the native backend, C# for rendering and application-side systems, and Python as a higher-level interface. Its current rendering work explores real-time OpenGL graphics, including primitive rendering, cameras, textures, text, and input handling. The project is intended to grow into a reusable framework rather than remain a single game or graphics demo, with an emphasis on clear boundaries between components and the ability to expose native functionality to higher-level code.",

    image: triforgeImg,
    github: "https://github.com/Rudravns/Triforge",

    highlights: [
        "Designed a hybrid C++ / C# / Python architecture",
        "Developed a native C++ backend and C# rendering layer",
        "Implemented real-time OpenGL rendering features",
        "Added support for primitives, cameras, textures, text, and input",
        "Exploring a Python-facing interface for higher-level scripting",
    ],

    gallery: [
        { src: triforgeImg, caption: "Triforge" },
    ],
};
