import jdecodeImg from "../../../assets/projects/JDecode.png";

export default {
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
};
