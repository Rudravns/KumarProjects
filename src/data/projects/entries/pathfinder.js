import pathfindingImg from "../../../assets/projects/PATHFINDING.png";
import p1 from "../../../../images/Pathfinder/1.png";
import p2 from "../../../../images/Pathfinder/2.png";
import p3 from "../../../../images/Pathfinder/3.png";
import p4 from "../../../../images/Pathfinder/4.png";
import p5 from "../../../../images/Pathfinder/5.png";
import p6 from "../../../../images/Pathfinder/6.png";
import p7 from "../../../../images/Pathfinder/7.png";
import p8 from "../../../../images/Pathfinder/8.png";
import p9 from "../../../../images/Pathfinder/9.png";


export default {
    id: "pathfinder",
    status: "Completed",
    title: "Pathfinding Visualizer",
    category: ["Algorithms", "Featured"],
    language: "Python",
    date: "Jul 2026",

    summary:
        "Interactive pathfinding visualization implementing four graph traversal algorithms, weighted terrain, and procedural maze generation.",

    description:
        "Developed as my AP Computer Science Principles Create Performance Task, Pathfinder is an interactive algorithm visualization tool built with Python and Pygame. It implements A*, Dijkstra's, Breadth-First Search (BFS), and Depth-First Search (DFS), allowing users to compare how different graph traversal strategies explore a grid and discover routes. Beyond basic pathfinding, the application supports weighted terrain with adjustable traversal costs, procedural maze generation using recursive DFS, and both animated and instant execution modes. Real-time metrics track explored nodes, path length, and accumulated traversal cost, making algorithmic behavior observable and comparable.",

    image: pathfindingImg,
    github: "https://github.com/Rudravns/PATHFINDING",

    highlights: [
        "Earned a 5 on the AP Computer Science Principles exam",
        "Implemented A*, Dijkstra's, BFS, and DFS pathfinding algorithms",
        "Developed recursive DFS-based procedural maze generation",
        "Implemented weighted terrain and configurable traversal costs",
        "Built interactive algorithm visualization with animated execution and real-time performance metrics",
    ],

    gallery: [
        { src: p2, caption: "Building a Maze using Depth First Search Algorithem" },
        { src: p1, caption: "Adding Water to the maze to add" },
        { src: p4, caption: "A star finding the path" },
        { src: p5, caption: "A star after finding the path" },
        { src: p6, caption: "Dijkstra's path" },
        { src: p7, caption: "Breath First Search's path" },
        { src: p8, caption: "Depth First Search's path" },
        { src: p9, caption: "Greddy Best First Search's path" },
    ],
};
