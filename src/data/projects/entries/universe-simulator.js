import universeSimulatorImg from "../../../assets/projects/Universe-Simulator.png";
import uni1 from "../../../../images/Universe_sim/1.png";
import uni2 from "../../../../images/Universe_sim/2.png";
import uni3 from "../../../../images/Universe_sim/3.png";

export default {
    id: "universe-simulator",
    status: "Experimental / Paused",
    title: "Universe Simulator",
    category: ["Simulation", "Physics", "Graphics / Rendering", "Featured"],
    language: "C++ / Raylib / GLSL",
    date: "2026",

    summary:
        "A 3D space and gravity simulation exploring celestial-body interactions and gravitational curvature of a spacetime grid.",

    description:
        "Universe Simulator is a C++ simulation built with Raylib and custom GLSL shaders. It models celestial bodies and their gravitational interactions, with support for creating bodies and updating their motion under gravity. Alongside the physics simulation, a shader-driven spacetime visualization represents gravitational potential by deforming a 3D grid around mass points. The project combines applied physics, numerical simulation, and real-time graphics. Its underlying simulation work is substantially implemented, while the visual presentation and demonstration environment remain experimental.",

    image: universeSimulatorImg,
    github: "https://github.com/Rudravns/Universe-Simulator",

    highlights: [
        "Implemented celestial-body creation and gravitational interactions",
        "Simulates body motion using a gravity-based physics model",
        "Built a 3D spacetime grid visualization using GLSL",
        "Uses mass points and gravitational potential to represent spacetime curvature",
        "Combines physics simulation with real-time C++ rendering",
    ],

    gallery: [
        { src: uni1, caption: "Top view of the simulation" },
        { src: uni2, caption: "Sun, Earth, Moon system" },
        { src: uni3, caption: "Scaling Between Celestial Objects and the Visual Representation of the Spacetime Fabric" }
    ],
};
