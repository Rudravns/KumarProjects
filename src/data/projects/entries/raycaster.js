import raycaster1 from "../../../../images/raycaster/1.png";
import raycaster2 from "../../../../images/raycaster/2.png";
import raycaster3 from "../../../../images/raycaster/3.png";

export default {
    id: "raycaster",
    status: "Completed",
    title: "Raycaster",
    category: ["Graphics / Rendering"],
    language: "Python / Pygame",

    summary:
        "Custom real-time 3D-style rendering engine using 2D raycasting, DDA, and distance-based wall projection.",

    description:
        "Implemented a real-time raycasting renderer using Python and Pygame to explore the fundamental rendering techniques behind early 3D games. Rather than rendering full 3D geometry, the engine operates on a two-dimensional grid-based world map and casts rays from the player's viewpoint to calculate distances to surrounding walls. Implemented the Digital Differential Analyzer (DDA) algorithm to efficiently determine ray intersections with the world grid. The renderer converts calculated wall distances into vertical screen projections, creating a three-dimensional perspective from a two-dimensional environment. The project also includes player movement, camera rotation, wall collision detection, and real-time rendering, demonstrating the mathematical foundations of early first-person game engines.",

    image: raycaster1,

    highlights: [
        "Implemented a real-time raycasting renderer using Python and Pygame",
        "Developed the DDA (Digital Differential Analyzer) raycasting algorithm",
        "Converted a 2D grid-based world into a 3D-style perspective",
        "Implemented distance-based wall projection and scaling",
        "Created player movement, camera rotation, and collision detection",
        "Explored the mathematical foundations of early 3D game rendering",
    ],

    gallery: [
        { src: raycaster1, caption: "Raycaster rendering environment." },
        { src: raycaster2, caption: "3D-style perspective generated from a 2D map." },
        { src: raycaster3, caption: "Raycasting and world rendering." },
    ],
};
