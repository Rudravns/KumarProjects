import geometryDashImg from "../../../assets/projects/Geo-Dash.png";

export default {
    id: "geometry-dash",
    status: "In progress",
    title: "Geometry Dash",
    category: ["Game Development", "Games"],
    language: "Python / Pygame",
    date: "2026",

    summary:
        "A collaborative Geometry Dash-inspired game featuring timed jumps, collision physics, multiple levels, and a level editor.",

    description:
        "Geometry Dash is a collaborative Python and Pygame project created as an AP Computer Science Principles performance task. It recreates the core rhythm-platforming loop with automatic player movement, timed jumps, obstacle collision, progress tracking, and multiple levels. The project also includes a level editor for creating and modifying gameplay layouts. Development was shared with a collaborator, and the project is undergoing final touch-ups.",

    image: geometryDashImg,
    github: "https://github.com/Rudravns/Geometry-Dash",

    highlights: [
        "Built a Geometry Dash-inspired platforming game with a collaborator",
        "Implemented automatic movement and timed jump mechanics",
        "Developed obstacle collision and level progression",
        "Added multiple levels and gameplay tracking",
        "Created a level editor for designing level layouts",
    ],

    gallery: [
        { src: geometryDashImg, caption: "Geometry Dash" },
    ],
};
