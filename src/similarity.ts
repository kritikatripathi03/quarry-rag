export function cosineSimilarity(a: number[], b: number[]) {
    if (a.length !== b.length) {
        throw new Error("Vectors must have same length!");
    }

    let dotA = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < a.length; i++) {
        dotA += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
    }

    if (normA === 0 || normB === 0) {
        throw new Error("Cannot compare zero-length vector!");
    }

    return dotA / (Math.sqrt(normA) * Math.sqrt(normB));
}