import { loadDocuments, chunkText, chunks } from "./ingest";

async function main() {
    const docs = await loadDocuments("data/docs");
    const chunks: Chunk[] = [];

    for (const doc of docs) {
        chunkText(doc.text).forEach((text, i) => {
            chunks.push({ source: doc.source, chunkId: i, text });
        });
    }

    console.log(`${docs.length} documents, ${chunks.length} chunks`);
    for (const c of chunks.slice(0, 5)) {
        console.log(c.chunkId, JSON.stringify(c.text));
    }
}

main();