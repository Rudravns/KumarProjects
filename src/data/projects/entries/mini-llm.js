import miniLLMImg from "../../../assets/projects/mini-LLM.png";

export default {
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
};
