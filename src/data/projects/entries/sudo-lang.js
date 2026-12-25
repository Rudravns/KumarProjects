import sudoLangImg from "../../../assets/projects/Sudo-Lang.png";

export default {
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
};
