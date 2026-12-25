import heliRun1 from "../../../../images/Heli-Run/1.png";
import heliRun2 from "../../../../images/Heli-Run/2.png";
import heliRun3 from "../../../../images/Heli-Run/3.png";
import heliRun4 from "../../../../images/Heli-Run/4.png";

export default {
    id: "heli-run",
    status: "Completed",
    title: "HELI RUN",
    category: ["Games"],
    language: "Python / Pygame",

    summary:
        "Side-scrolling helicopter arcade game featuring procedural obstacle generation, collision detection, and dynamically increasing difficulty.",

    description:
        "Developed HELI RUN, a side-scrolling arcade game built with Python and Pygame. Players control a helicopter navigating through an endless sequence of obstacles, attempting to survive for as long as possible without colliding with surrounding terrain or obstacles. Implemented responsive helicopter movement, obstacle generation, and collision detection to create a continuously evolving gameplay experience. The game also features dynamic difficulty scaling, progressively increasing the challenge as players advance. This project explores real-time game loops, procedural content generation, collision systems, and responsive input handling within a 2D game environment.",

    image: heliRun1,
    itch: "https://rudravns.itch.io/heli-run",

    highlights: [
        "Built a side-scrolling arcade game using Python and Pygame",
        "Implemented procedural obstacle generation for endless gameplay",
        "Developed helicopter movement with responsive keyboard and mouse controls",
        "Created collision detection for obstacles and surrounding terrain",
        "Implemented dynamic difficulty scaling as gameplay progresses",
        "Designed a continuous game loop with real-time input and rendering",
    ],

    gallery: [
        { src: heliRun1, caption: "HELI RUN gameplay." },
        { src: heliRun2, caption: "Helicopter movement and obstacle navigation." },
        { src: heliRun3, caption: "Procedurally generated obstacles." },
        { src: heliRun4, caption: "Additional gameplay features." },
    ],
};
