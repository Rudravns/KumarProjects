import ballout1 from "../../../../images/ballout/1.png";
import ballout2 from "../../../../images/ballout/2.png";
import ballout3 from "../../../../images/ballout/3.png";
import ballout4 from "../../../../images/ballout/4.png";
import ballout5 from "../../../../images/ballout/5.png";
import ballout6 from "../../../../images/ballout/6.png";
import ballout7 from "../../../../images/ballout/7.png";

export default {
    id: "ballout",
    status: "Completed",
    title: "Ballout",
    category: ["Games"],
    language: "Python / Pygame",

    summary:
        "Physics-based arcade soccer game featuring responsive ball movement, opponent AI, and local multiplayer gameplay.",

    description:
        "Developed Ballout, a fast-paced arcade-style soccer game built with Python and Pygame. Inspired by a controller-based soccer game, the project was created to provide an accessible multiplayer experience that could be played locally. Players control a ball, maintain momentum, avoid opposing players, and compete to score as many goals as possible within a 90-second match. The game features custom entity and class systems for managing players, ball behavior, and gameplay mechanics, alongside collision detection and responsive movement controls. It also includes computer-controlled opponents and an experimental multiplayer implementation, exploring game-state management and player interaction.",

    image: ballout1,
    itch: "https://rudravns.itch.io/ballout",

    highlights: [
        "Developed a physics-based arcade soccer game using Python and Pygame",
        "Implemented responsive movement and ball-control mechanics",
        "Created collision detection and opponent interaction systems",
        "Added computer-controlled opponents for single-player gameplay",
        "Implemented timed 90-second matches with goal-based scoring",
        "Experimented with local multiplayer functionality",
        "Organized gameplay logic into modular classes and entity systems",
    ],

    gallery: [
        { src: ballout1, caption: "Ballout gameplay." },
        { src: ballout2, caption: "Player movement and ball mechanics." },
        { src: ballout3, caption: "Match gameplay and opponent interaction." },
        { src: ballout4, caption: "Additional gameplay features." },
        { src: ballout5, caption: "1v1 and 2v2 single player mod with bots." },
        { src: ballout6, caption: "Starting of a 2v2 with bots." },
        { src: ballout7, caption: "Lan multiplayer support." },
    ],
};
