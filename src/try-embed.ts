import { constrainedMemory } from "node:process";
import { embed } from "./embed";
import { cosineSimilarity } from "./similarity";

async function main() {
    const sentences = [
        "How do I reset my password?",
        "I forgot my login details",
        "What is the best pasta recipe?"
    ];
    const query = "I can't sign in to my account"

    const [queryVec, ...sentenceVecs] = await embed([query, ...sentences]);
    console.log("Vector length: ", queryVec.length);

    sentences.forEach((s, i) => {
        console.log(cosineSimilarity(queryVec, sentenceVecs[i]).toFixed(3), s);

    })
}

main();