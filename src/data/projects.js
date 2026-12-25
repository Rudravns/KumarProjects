// Base thumbnails
import chessImg from "../assets/projects/chess.jpg";
import cnnImg from "../assets/projects/CNN.webp";
import jdecodeImg from "../assets/projects/JDecode.png";
import pathfindingImg from "../assets/projects/PATHFINDING.png";

// Chess
import chess1 from "../../images/chess/1.png";
import chess2 from "../../images/chess/2.png";
import chess3 from "../../images/chess/3.png";
import chess4 from "../../images/chess/4.png";
import chess5 from "../../images/chess/5.png";

// Neural Network
import nn0 from "../../images/NN/0.png";
import nn1 from "../../images/NN/1.png";
import nn2 from "../../images/NN/2.png";
import nn3 from "../../images/NN/3.png";
import nn4 from "../../images/NN/4.png";
import nn5 from "../../images/NN/5.png";
import nn6 from "../../images/NN/6.png";
import nn7 from "../../images/NN/7.png";
import nn8 from "../../images/NN/8.png";
import nn9 from "../../images/NN/9.png";
import nnNone from "../../images/NN/None.png";

// CNN
import cnn1 from "../../images/CNN/1.png";
import cnn2 from "../../images/CNN/2.png";
import cnn3 from "../../images/CNN/3.png";
import cnn4 from "../../images/CNN/4.png";
import cnn5 from "../../images/CNN/5.png";
import cnn6 from "../../images/CNN/6.png";
import cnn7 from "../../images/CNN/7.png";
import cnn8 from "../../images/CNN/8.png";
import cnn9 from "../../images/CNN/9.png";
import cnn10 from "../../images/CNN/10.png";
import cnn11 from "../../images/CNN/11.png";
import cnn12 from "../../images/CNN/12.png";
import cnn13 from "../../images/CNN/13.png";
import cnn14 from "../../images/CNN/14.png";

// Froststep
import froststep1 from "../../images/froststep/1.png";
import froststep2 from "../../images/froststep/2.png";
import froststep3 from "../../images/froststep/3.png";
import froststep4 from "../../images/froststep/4.png";
import froststep5 from "../../images/froststep/5.png";

// Ballout
import ballout1 from "../../images/ballout/1.png";
import ballout2 from "../../images/ballout/2.png";
import ballout3 from "../../images/ballout/3.png";
import ballout4 from "../../images/ballout/4.png";
import ballout5 from "../../images/ballout/5.png";
import ballout6 from "../../images/ballout/6.png";
import ballout7 from "../../images/ballout/7.png";

// HELI RUN
import heliRun1 from "../../images/Heli-Run/1.png";
import heliRun2 from "../../images/Heli-Run/2.png";
import heliRun3 from "../../images/Heli-Run/3.png";
import heliRun4 from "../../images/Heli-Run/4.png";

// Minecraft
import minecraft1 from "../../images/minecraft/1.png";
import minecraft2 from "../../images/minecraft/2.png";
import minecraft3 from "../../images/minecraft/3.png";
import minecraft4 from "../../images/minecraft/4.png";
import minecraft5 from "../../images/minecraft/5.png";
import minecraft6 from "../../images/minecraft/6.png";
import minecraft7 from "../../images/minecraft/7.png";
import minecraft8 from "../../images/minecraft/8.png";
import minecraft9 from "../../images/minecraft/9.png";

// Raycaster
import raycaster1 from "../../images/raycaster/1.png";
import raycaster2 from "../../images/raycaster/2.png";
import raycaster3 from "../../images/raycaster/3.png";

// Triforge
import triforgeImg from "../assets/projects/Triforge.png";

// Advanced Raycasting
import advancedRaycastingImg from "../assets/projects/Adv_Raycasting.png";

// Universe Simulator
import universeSimulatorImg from "../assets/projects/Universe-Simulator.png";

// Pytherra
import pytherraImg from "../assets/projects/Pytherra.png";

// Sudo Lang
import sudoLangImg from "../assets/projects/Sudo-Lang.png";

// Physics Engine
import physicsEngineImg from "../assets/projects/Phyiscs_Engine.png";

// Geometry Dash
import geometryDashImg from "../assets/projects/Geo-Dash.png";

// TI-84 Apps
import ti84AppsImg from "../assets/projects/ti-84-apps.png";

// Mini-LLM
import miniLLMImg from "../assets/projects/mini-LLM.png";

import code211_img from "../assets/projects/code211.png"
export const PROJECTS = [
    {
        id: "code211",
        status: "Completed",
        title: "Code211 Website",
        category: ["Websites", "Featured"],
        language: "HTML / CSS / React",
        date: "Nov 2026",

        summary:
            "Event website built for the Code211 hackathon at code211.net.",

        description:
            "Designed and built the official event website for the Code211 hackathon (code211.net) using HTML, CSS, and React. The site presents key event information, schedule/track details, and clear calls to action so participants can easily find what they need and get involved. Has build in team selecter, manager and deleter. There are 2 websites, one runs for 4-5 months for the actual registeration and the event. The other one is for off season kept on until the actual one is active. Both were created by me.",

        image: code211_img,
        projectUrl: "https://code211.net",
        github: "https://github.com/Rudravns/Code211-Beta",

        highlights: [
            "Built and launched the live event site at code211.net",
            "Developed with HTML, CSS, and React for a clean, responsive layout",
            "Structured event information and navigation for hackathon participants",
            "Event registeration",
            "Dual website, one for on season one for off season"
        ],
    },
    {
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
    },

    {
        id: "jdecode",
        status: "Completed",
        title: "JDecode",
        category: ["Libraries", "Featured"],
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
        id: "neural-network",
        status: "Completed",
        title: "Neural Network",
        category: ["AI / ML"],
        language: "Python / NumPy",
        date: "2026",

        summary:
            "From-scratch multi-layer perceptron trained on MNIST to recognize handwritten digits, with an interactive Pygame inference interface.",

        description:
            "Designed and implemented a fully connected neural network from scratch using Python and NumPy, without relying on deep learning frameworks. The model uses a multi-layer perceptron architecture with ReLU activation functions in its hidden layers and a Softmax output layer for classifying handwritten digits from 0–9. Implemented forward propagation, backpropagation, gradient computation, and model training using the MNIST dataset. The project also includes an interactive Pygame interface that allows users to draw handwritten digits on a canvas and receive real-time model predictions. Model weights can be saved and loaded through JSON serialization, allowing trained models to persist between sessions.",

        image: nn1,
        github: "https://replit.com/@-THE-CODER-/Neural-network-1",

        highlights: [
            "Implemented a multi-layer perceptron entirely from scratch using NumPy",
            "Developed forward propagation and backpropagation with custom gradient calculations",
            "Implemented ReLU hidden-layer activation and Softmax output classification",
            "Trained and evaluated the network using the MNIST handwritten digit dataset",
            "Created an interactive Pygame interface for drawing and recognizing handwritten digits",
            "Implemented JSON-based model persistence for saving and loading trained weights",
        ],

        gallery: [
            { src: nn0, caption: "Handwritten digit recognition: 0." },
            { src: nn1, caption: "Neural network project interface." },
            { src: nn2, caption: "Handwritten digit recognition: 2." },
            { src: nn3, caption: "Handwritten digit recognition: 3." },
            { src: nn4, caption: "Handwritten digit recognition: 4." },
            { src: nn5, caption: "Handwritten digit recognition: 5." },
            { src: nn6, caption: "Handwritten digit recognition: 6." },
            { src: nn7, caption: "Handwritten digit recognition: 7." },
            { src: nn8, caption: "Handwritten digit recognition: 8." },
            { src: nn9, caption: "Handwritten digit recognition: 9." },
            { src: nnNone, caption: "Recognition with no digit drawn." },
        ],
    },

    {
        id: "cnn",
        status: "Completed",
        title: "Convolutional Neural Network",
        category: ["AI / ML", "Featured"],
        language: "Python / NumPy",
        date: "Jun 2026",

        summary:
            "Framework-free CNN implemented from scratch using NumPy, featuring custom layers, backpropagation, and live image recognition.",

        description:
            "Designed and implemented a modular Convolutional Neural Network entirely from scratch using Python and NumPy, without relying on high-level deep learning frameworks such as PyTorch or TensorFlow. The architecture consists of independently implemented layers, including Conv2D, ReLU, MaxPool2D, Flatten, and Dense, each supporting forward and backward propagation. Developed the underlying mathematical operations for convolution, gradient computation, categorical cross-entropy loss, and stochastic gradient descent optimization. The network supports multiple image classification tasks, including grayscale EMNIST handwritten digit recognition and RGB-based Fruits-360 classification using 32×32 image inputs. Implemented a flexible data preprocessing pipeline featuring image resizing, letterboxing, transparency handling, and bounding-box cropping to accommodate real-world image inputs. The project also includes a dynamic network configuration system and an interactive Pygame inference canvas for real-time image classification, alongside binary model checkpointing for saving and loading trained weights.",

        image: cnnImg,
        github: "https://github.com/Rudravns/Convolutional-Neural-Network",

        highlights: [
            "Built a modular convolutional neural network entirely from scratch using Python and NumPy",
            "Implemented Conv2D, ReLU, MaxPool2D, Flatten, and Dense layers with forward and backward propagation",
            "Developed custom convolution operations, gradient calculations, and SGD optimization",
            "Implemented categorical cross-entropy loss and Softmax-based classification",
            "Trained models on EMNIST handwritten digits and Fruits-360 RGB image datasets",
            "Developed image preprocessing pipelines with resizing, letterboxing, transparency handling, and cropping",
            "Created a dynamic network configuration system using Python dictionaries",
            "Built an interactive Pygame inference canvas supporting real-time image classification",
            "Implemented binary model checkpointing using Python pickle serialization",
        ],

        gallery: [
            { src: cnn1, caption: "CNN project interface." },
            { src: cnn2, caption: "Convolutional neural network architecture." },
            { src: cnn3, caption: "Image classification and inference." },
            { src: cnn4, caption: "Additional CNN functionality." },
            { src: cnn5, caption: "CNN classification of number 0." },
            { src: cnn6, caption: "CNN classification of number 6." },
            { src: cnn7, caption: "CNN classification of number 1." },
            { src: cnn8, caption: "CNN classification of number 2." },
            { src: cnn9, caption: "CNN classification of number 3." },
            { src: cnn10, caption: "CNN classification of number 4." },
            { src: cnn11, caption: "CNN classification of number 5.." },
            { src: cnn12, caption: "CNN classification of number 7." },
            { src: cnn13, caption: "CNN classification of number 8." },
            { src: cnn14, caption: "CNN classification of number 9." },
        ],
    },

    {
        id: "chess",
        status: "Completed",
        title: "Chess Engine",
        category: ["Games", "Featured"],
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

        gallery: [
            { src: chess1, caption: "Starting board state with the Move History sidebar." },
            { src: chess2, caption: "In-game legal move indicators and algebraic notation tracking." },
            { src: chess3, caption: "En passant and kingside castling (O-O) fully implemented." },
            { src: chess4, caption: "Interactive pawn promotion picker (Queen, Rook, Knight, Bishop)." },
            { src: chess5, caption: "Checkmate detection (Qxf7#) with king highlight." },
        ],
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
        id: "advanced-raycasting",
        status: "Experimental / Paused",
        title: "Advanced Raycasting",
        category: ["Graphics / Rendering", "Game Development", "Featured"],
        language: "Java / GLSL",
        date: "2026",

        summary:
            "A real-time raycasting renderer featuring textured environments, material mapping, and dynamic shader-based lighting.",

        description:
            "Advanced Raycasting is a real-time rendering experiment built with Java, Jaylib, and GLSL. It extends the classic raycasting approach with textured wall rendering, normal and parallax mapping, and shader-based lighting for walls, floors, and ceilings. The renderer supports multiple point lights and uses GPU shaders to create a more detailed atmosphere than a basic grid-based raycaster. The project is primarily a graphics and rendering demonstration rather than a complete game; its focus is the rendering pipeline, material effects, lighting, and performance.",

        image: advancedRaycastingImg,
        github: "https://github.com/Rudravns/Adv_Raycasting",

        highlights: [
            "Implemented a real-time raycasting renderer in Java",
            "Added textured wall rendering with normal and parallax mapping",
            "Developed GLSL lighting for walls, floors, and ceilings",
            "Supports multiple dynamic point lights",
            "Focused on rendering quality and performance rather than a complete game",
        ],

        gallery: [
            { src: advancedRaycastingImg, caption: "Advanced Raycasting" },
        ],
    },

    {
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
            { src: universeSimulatorImg, caption: "Universe Simulator" },
        ],
    },

    {
        id: "pytherra",
        status: "In progress",
        title: "Pytherra",
        category: ["Game Development", "Procedural Generation"],
        language: "Python / Pygame CE",
        date: "2026",

        summary:
            "A 2D sandbox and terrain-exploration project featuring procedural worlds, chunk-based loading, and interactive block systems.",

        description:
            "Pytherra is an in-progress 2D sandbox project built with Python and Pygame CE. It combines procedural terrain generation with a chunk-based world system and player interaction. Implemented systems include world rendering and loading, player movement and collision, inventory management, crafting, and block placement and breaking. The project explores how a large procedural world can be divided into manageable regions while maintaining responsive rendering and interaction.",

        image: pytherraImg,
        github: "https://github.com/Rudravns/Pytherra",

        highlights: [
            "Developed procedural terrain generation",
            "Implemented chunk-based world organization and loading",
            "Built player movement, camera, and collision systems",
            "Added inventory and crafting functionality",
            "Implemented interactive block placement and breaking",
        ],

        gallery: [
            { src: pytherraImg, caption: "Pytherra" },
        ],
    },

    {
        id: "sudo-lang",
        status: "Experimental / Paused",
        title: "Sudo Lang",
        category: ["Programming Languages", "Developer Tools"],
        language: "Python",
        date: "2026",

        summary:
            "A custom interpreted programming language with a parser, abstract syntax tree, and evaluator.",

        description:
            "Sudo Lang is an experimental programming-language project implemented in Python. It includes a tokenizer and parser that transform source code into an abstract syntax tree, followed by an evaluator that executes the resulting statements. The language supports core programming constructs such as variable assignment, input and output, conditionals, loops, functions, return values, and exception handling. The project explores the stages involved in building an interpreter, from defining syntax and parsing expressions to representing and executing program logic. Development of the editor grammar and syntax-highlighting integration was paused, but the interpreter itself supports working language features.",

        image: sudoLangImg,
        github: "https://github.com/Rudravns/Sudo-Lang",

        highlights: [
            "Built a custom parser and abstract syntax tree",
            "Implemented an evaluator for executing parsed programs",
            "Supports variables, input/output, conditionals, and loops",
            "Added function definitions, return values, and exception handling",
            "Explores tokenizer, parser, AST, and interpreter architecture",
        ],

        gallery: [
            { src: sudoLangImg, caption: "Sudo Lang" },
        ],
    },

    {
        id: "physics-engine",
        status: "Completed",
        title: "Physics Engine",
        category: ["Simulation", "Physics"],
        language: "Java",
        date: "2026",

        summary:
            "An interactive physics simulation implementing concepts and systems drawn from AP Physics 1.",

        description:
            "Physics Engine is a Java-based simulation project built to explore mechanics through interactive objects and physical behavior. It brings together a range of AP Physics 1 concepts in a visual environment, allowing different object types and physical interactions to be simulated. The project focuses on translating classroom physics concepts into program logic and observable simulations, connecting equations and models with object behavior.",

        image: physicsEngineImg,
        github: "https://github.com/Rudravns/Phyiscs_Engine",

        highlights: [
            "Implemented a Java-based physics simulation",
            "Models a range of mechanics concepts covered in AP Physics 1",
            "Supports multiple object types and physical interactions",
            "Connects mathematical physics models with interactive simulation",
        ],

        gallery: [
            { src: physicsEngineImg, caption: "Physics Engine" },
        ],
    },

    {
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
    },

    {
        id: "ti-84-apps",
        status: "In progress",
        title: "TI-84 Apps",
        category: ["Developer Tools", "Utilities"],
        language: "Python / TI-84 Plus CE",
        date: "2026",

        summary:
            "A growing collection of Python applications and experiments developed for the TI-84 Plus CE Python graphing calculator.",

        description:
            "TI-84 Apps is a collection of small applications and experiments written for the TI-84 Plus CE Python edition. The project explores the calculator's Python environment and its constraints, with each app designed to provide a useful or entertaining function directly on the device. The collection is intended to grow as additional applications are developed.",

        image: ti84AppsImg,
        github: "https://github.com/Rudravns/ti-84-apps",

        highlights: [
            "Developed Python applications for the TI-84 Plus CE",
            "Explores programming within a constrained calculator environment",
            "Organizes multiple small applications in one collection",
            "Actively expanding the collection with additional apps",
        ],

        gallery: [
            { src: ti84AppsImg, caption: "TI-84 Apps" },
        ],
    },

    {
        id: "mini-llm",
        status: "Experimental / Paused",
        title: "Mini-LLM",
        category: ["AI / ML", "Experiments"],
        language: "Python / PyTorch",
        date: "2026",

        summary:
            "An early character-level transformer experiment exploring tokenization, causal self-attention, and next-character prediction.",

        description:
            "Mini-LLM is an early experiment in building a small transformer-based language model with PyTorch. It explores character-level tokenization, causal self-attention, transformer blocks, and next-character prediction, with training experiments using text datasets such as Tiny Shakespeare. The project was an initial attempt to understand the components of a language model rather than a reliable general-purpose text generator. It is best presented as an educational experiment in transformer architecture and language-model training.",

        image: miniLLMImg,
        github: "https://github.com/Rudravns/mini-LLM",

        highlights: [
            "Experimented with a character-level language-modeling task",
            "Implemented causal self-attention and transformer blocks",
            "Built tokenization and text-sampling components",
            "Explored next-character prediction and model training with PyTorch",
            "Presented as an early learning experiment, not a finished LLM",
        ],

        gallery: [
            { src: miniLLMImg, caption: "Mini-LLM" },
        ],
    },
];

export const CATEGORIES = [
    "All",
    ...new Set(PROJECTS.flatMap((project) => [...project.category, ...(project.status ? [project.status] : [])])),
].sort((a, b) => {
    if (a === "All") return -1;
    if (b === "All") return 1;
    return a.localeCompare(b);
});