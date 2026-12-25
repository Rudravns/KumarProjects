import froststep1 from "../../../../images/froststep/1.png";
import froststep2 from "../../../../images/froststep/2.png";
import froststep3 from "../../../../images/froststep/3.png";
import froststep4 from "../../../../images/froststep/4.png";
import froststep5 from "../../../../images/froststep/5.png";

export default {
    id: "froststep",
    status: "Completed",
    title: "Froststep",
    category: ["Games"],
    language: "Python / Pygame",
    date: "2026",

    summary:
        "Top-down survival game featuring resource management, environmental hazards, enemy AI, and a dynamically expanding beacon of warmth.",

    description:
        "Developed Froststep, a top-down survival game created for the Pygame Community Winter Jam 2026. Set in a frozen world covered by darkness and freezing fog, players must explore the environment, collect resources, and return them to a central beacon to maintain their warmth. The gameplay revolves around resource management, environmental exploration, and survival against roaming enemies. Implemented a three-slot inventory system, resource collection and depositing mechanics, and a warmth management system tied to the beacon's progression. The game also features state-based enemy AI with wandering, chasing, and attacking behaviors. From a technical perspective, the project includes optimized collision detection, dynamic fog-of-war rendering, resolution scaling, and asset management for a large 5000×5000 world.",

    image: froststep1,
    itch: "https://rudravns.itch.io/froststep",

    highlights: [
        "Created a top-down survival game for Pygame Community Winter Jam 2026",
        "Designed a resource collection and management system with a three-slot inventory",
        "Implemented a dynamic warmth system connected to beacon progression",
        "Developed state-based spider AI with wandering, chasing, and attacking behaviors",
        "Built dynamic fog-of-war rendering using alpha surfaces",
        "Optimized collision detection and rendering for a 5000×5000 game world",
        "Implemented fullscreen and windowed resolution scaling",
    ],

    gallery: [
        { src: froststep1, caption: "Froststep gameplay environment." },
        { src: froststep2, caption: "Exploring the frozen world." },
        { src: froststep3, caption: "Resource collection and survival mechanics." },
        { src: froststep4, caption: "Additional gameplay and world features." },
        { src: froststep5, caption: "Death menu." },
    ],
};
