import chessImg from "../../../assets/projects/chess.jpg";
import chess1 from "../../../../images/chess/1.png";
import chess2 from "../../../../images/chess/2.png";
import chess3 from "../../../../images/chess/3.png";
import chess4 from "../../../../images/chess/4.png";
import chess5 from "../../../../images/chess/5.png";

export default {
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
};
