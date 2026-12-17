const OLLAMA_URL = process.env.OLLAMA_URL ?? "https://localhost:11434";
const EMBED_MODEL = process.env.EMBED_MODEL ?? "nomic-embed-text";

export async function embed(texts: string[]): Promise<number[][]> {
    if (texts.length === 0) return [];
    const res = await fetch(`${OLLAMA_URL}/api/embed`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: EMBED_MODEL, input: texts }),
    })

    if (!res.ok) {
        throw new Error(`Embedding request failed: ${res.status} ${await res.text()}`;)
    }

    const data = (await res.json()) as { embeddings: number[][] };


}