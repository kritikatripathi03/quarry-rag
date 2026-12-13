import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

export interface Chunk {
    source: string,
    chunkId: number,
    text: string
}

export async function loadDocuments(
    folder: string
): Promise<{ source: string; text: string }[]> {
    const files = await readdir(folder);
    const docs: { source: string; text: string }[] = [];

    for (const file of files) {
        const ext = path.extname(file).toLowerCase()
        if (ext !== ".md" && ext !== ".txt") continue;

        try {
            const text = await readFile(path.join(folder, file), "utf-8");
            docs.push({ source: file, text });
        } catch (err) {
            console.warn(`Skipping ${file}: could not read it`, err);
        }
    }
    return docs;
}

export function chunkText(
    text: string,
    chunkSize = 500,
    overlap = 50
): string[] {
    if (chunkSize <= 0) throw new Error("chunkSize must be greater than 0");
    if (overlap < 0 || overlap >= chunkSize) {
        throw new Error("Overlap must be greater than 0 or lesser than chunkSize");
    }

    const step = chunkSize - overlap;
    const chunks: string[] = [];

    for (let start = 0; start < text.length; start += step) {
        const piece = text.slice(start, start + chunkSize).trim();
        if (piece.length > 0) chunks.push(piece);
        if (start + chunkSize >= text.length) break;
    }
    return chunks;
}