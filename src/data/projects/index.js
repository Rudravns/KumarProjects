const modules = import.meta.glob("./entries/*.js", {
    eager: true,
    import: "default",
});

const PROJECT_ORDER = [
    "code211",
    "pathfinder",
    "jdecode",
    "neural-network",
    "cnn",
    "chess",
    "froststep",
    "ballout",
    "heli-run",
    "raycaster",
    "minecraft",
    "triforge",
    "advanced-raycasting",
    "universe-simulator",
    "pytherra",
    "sudo-lang",
    "physics-engine",
    "geometry-dash",
    "ti-84-apps",
    "mini-llm",
];

const orderIndex = new Map(PROJECT_ORDER.map((id, index) => [id, index]));

export const PROJECTS = Object.values(modules).sort((a, b) => {
    const indexA = orderIndex.get(a.id) ?? Number.MAX_SAFE_INTEGER;
    const indexB = orderIndex.get(b.id) ?? Number.MAX_SAFE_INTEGER;
    return indexA - indexB;
});

export const CATEGORIES = [
    ...new Set(PROJECTS.flatMap((project) => project.category)),
];
