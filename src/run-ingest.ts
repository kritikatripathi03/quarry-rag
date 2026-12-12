import { loadDocuments, chunkText, chunks } from "./ingest";

async function main() {
    const docs = await loadDocuments("data/docs");
    const chunks: Chunk[] = [];

    for(const doc of docs) {
        chunkText(doc.text).forEach((text, i) => {
            chunks.push({ source: doc.source, chunkId: i, text });
        });
    }

    console.log(`${docs.length} documents, ${chunks.length} chunks`);
    console.log(chunks[0]);
}

main();