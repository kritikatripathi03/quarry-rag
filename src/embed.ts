const OLLAMA_URL = process.env.OLLAMA_URL ?? "http://localhost:11434";
const EMBED_MODEL = process.env.EMBED_MODEL ?? "nomic-embed-text";

export async function embed(texts: string[]): Promise<number[][]> {
    if (texts.length === 0) return [];
    const res = await fetch(`${OLLAMA_URL}/api/embed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: EMBED_MODEL, input: texts }),
    })

    if (!res.ok) {
        throw new Error(`Embedding request failed: ${res.status} ${await res.text()}`);
    }

    const data = (await res.json()) as { embeddings: number[][] };

    if (data.embeddings.length !== texts.length) {
        throw new Error("Got a different number of embeddings than texts sent");
    }
    return data.embeddings;
}

export async function embedInBatches(
    texts: string[],
    batchSize = 32,
): Promise<number[][]> {
    const all: number[][] = [];
    for (let i = 0; i < texts.length; i += batchSize) {
        const batch = texts.slice(i, i + batchSize);
        all.push(...(await embed(batch)));
    }

    return all;
}