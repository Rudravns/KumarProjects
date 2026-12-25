import minecraft1 from "../../../../images/minecraft/1.png";
import minecraft2 from "../../../../images/minecraft/2.png";
import minecraft3 from "../../../../images/minecraft/3.png";
import minecraft4 from "../../../../images/minecraft/4.png";
import minecraft5 from "../../../../images/minecraft/5.png";
import minecraft6 from "../../../../images/minecraft/6.png";
import minecraft7 from "../../../../images/minecraft/7.png";
import minecraft8 from "../../../../images/minecraft/8.png";
import minecraft9 from "../../../../images/minecraft/9.png";

export default {
    id: "minecraft",
    status: "Completed",
    title: "Minecraft",
    category: ["Games", "Procedural Generation"],
    language: "Python / Pygame / OpenGL",

    summary:
        "3D block-based sandbox game featuring procedural world generation, block placement and destruction, and controller support.",

    description:
        "Developed a Minecraft-inspired 3D sandbox game using Python, Pygame, and a modified OpenGL rendering framework. The project explores real-time 3D graphics and interactive world manipulation through a block-based environment. Players can explore the world, place and destroy blocks, and interact with an inventory system to construct their own structures. Implemented procedural world generation, interactive block manipulation, and responsive movement controls. The game also includes DualSense controller support, allowing players to navigate the environment, control the camera, interact with blocks, and manage inventory through a game controller. This project explores 3D rendering, input handling, world interaction, and the integration of graphics libraries within a Python game engine.",

    image: minecraft1,

    highlights: [
        "Developed a 3D block-based sandbox game using Python and OpenGL",
        "Implemented interactive block placement and destruction",
        "Created procedural world generation",
        "Developed player movement and camera controls within a 3D environment",
        "Implemented an interactive inventory system",
        "Integrated DualSense controller support for movement, camera control, and block interaction",
    ],

    gallery: [
        { src: minecraft1, caption: "Minecraft-inspired 3D sandbox environment." },
        { src: minecraft2, caption: "Block placement and world interaction." },
        { src: minecraft3, caption: "Exploring the procedurally generated world." },
        { src: minecraft4, caption: "Additional sandbox and controller features." },
        { src: minecraft5, caption: "Building a House." },
        { src: minecraft6, caption: "Inside the House." },
        { src: minecraft7, caption: "Surrounding Terrain using Perlin-Noise." },
        { src: minecraft8, caption: "Under the world." },
        { src: minecraft9, caption: "One line needed to generate and run the whole game" },
    ],
};
