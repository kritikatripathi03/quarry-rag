import { cosineSimilarity } from "./similarity"

const docs = [
    { name: "about case", vector: [1, 0, 0] },
    { name: "about kitten", vector: [0.9, 0.1, 0] },
    { name: "about taxes", vector: [0, 0, 1] },
];

const query = [1, 0.1, 0];