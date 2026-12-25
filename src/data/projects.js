
import chessImg from "../assets/projects/chess.jpg";
import cnnImg from "../assets/projects/CNN.webp";
import jdecodeImg from "../assets/projects/JDecode.png";
import pathfindingImg from "../assets/projects/PATHFINDING.png";

export const PROJECTS = [
    {
        id: "pathfinder",
        title: "Pathfinding Visualizer",
        category: "Algorithms",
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
    },

    {
        id: "jdecode",
        title: "JDecode",
        category: "Libraries",
        language: "Java",
        date: "Nov 2026",
        summary:
            "Lightweight, dependency-free Java JSON parser and serializer with an object-oriented API and UTF-8 file handling.",

        description:
            "JDecode is a lightweight JSON parsing and serialization library developed in Java 11+ to simplify structured data management in applications and games. Rather than relying on external JSON frameworks, I implemented a custom parser that handles JSON syntax, including escaped strings, numeric representations, booleans, null values, nested objects, and arrays. Its dictionary-based API provides methods for storing, retrieving, and modifying typed values, while its serialization system converts Java collections and primitive values into compact or formatted JSON. The library also includes UTF-8 file loading and saving utilities, allowing developers to integrate configuration management and persistent data storage without third-party runtime dependencies.",

        image: jdecodeImg,
        github: "https://github.com/Rudravns/JDecode",

        highlights: [
            "Implemented a custom JSON parser and serializer without third-party runtime dependencies",
            "Supports nested objects, arrays, escaped strings, numeric types, booleans, and null values",
            "Designed an object-oriented dictionary API for storing and retrieving structured data",
            "Implemented compact and configurable indented JSON serialization",
            "Integrated UTF-8 file reading, writing, and exception-based error handling",
        ],
    },

    {
        id: "cnn",
        title: "Convolutional Neural Network",
        category: "AI / ML",
        language: "Python / NumPy",
        date: "Jun 2026",
        summary:
            "Framework-free CNN implemented from scratch using NumPy, featuring custom layers, backpropagation, and live image recognition.",

        description:
            "Designed and implemented a modular Convolutional Neural Network entirely from scratch using Python and NumPy, without relying on high-level deep learning frameworks such as PyTorch or TensorFlow. The network is built from independently implemented layers, including Conv2D, ReLU, MaxPool2D, Flatten, and Dense, each supporting forward and backward propagation. I developed the underlying training pipeline, including gradient computation, categorical cross-entropy loss, softmax activation, and stochastic gradient descent optimization. The project includes dataset ingestion and preprocessing for handwritten digit and image classification, model checkpointing through serialization, and an interactive Pygame application where users can draw inputs on a 28x28 canvas and receive live model predictions.",

        image: cnnImg,
        github: "https://github.com/Rudravns/Convolutional-Neural-Network",

        highlights: [
            "Built a modular CNN entirely from scratch using Python and NumPy",
            "Implemented Conv2D, ReLU, MaxPool2D, Flatten, and Dense layers with forward and backward propagation",
            "Developed custom training and optimization pipelines using categorical cross-entropy and SGD",
            "Implemented dataset ingestion and preprocessing for MNIST/EMNIST and Fruits-360 classification",
            "Created an interactive Pygame inference interface with real-time handwritten digit recognition",
            "Implemented model checkpointing and weight persistence using Python serialization",
        ],
    },

    {
        id: "chess",
        title: "Chess Engine",
        category: "Games / Systems",
        language: "Python / C#",
        date: "2026",
        summary:
            "Hybrid Python and C# chess application combining an interactive Pygame interface with a dedicated move-generation backend.",

        description:
            "Developed a hybrid chess application that separates its graphical interface and game management from performance-critical chess logic. The frontend is written in Python using Pygame, while a dedicated C# backend handles move generation and validation, connected through Python.NET. The engine implements legal move validation, check detection, pins, and special chess rules, including castling, en passant, and pawn promotion. The application also supports FEN-based board representation, PGN move history generation, and interactive game-state navigation, allowing users to revisit previous positions and restore earlier states. This project explores cross-language integration, modular software architecture, and the implementation of complex game rules.",

        image: chessImg,
        github: "https://github.com/Rudravns/chess",

        highlights: [
            "Designed a hybrid Python/C# architecture using Python.NET for cross-language integration",
            "Implemented C#-based move generation and legal move validation",
            "Supports check detection, pins, castling, en passant, and pawn promotion",
            "Integrated FEN board representation and PGN move history generation",
            "Implemented interactive game-state navigation and restoration through move history",
            "Separated graphical rendering, game management, and engine logic into modular components",
        ],
    },
];
