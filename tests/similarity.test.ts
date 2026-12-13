import { describe, it, expect } from "vitest";
import { cosineSimilarity } from "../src/similarity";

describe("cosineSimilarity", () => {
    it("returns 1 for identical vectors", () => {
        expect(cosineSimilarity([1, 0], [1, 0])).toBeCloseTo(1);
    });

    it("returns 0 for perpendicular vectors", () => {
        expect(cosineSimilarity([1, 0], [0, 1])).toBeCloseTo(0);
    });

    it("returns -1 for opposite vectors", () => {
        expect(cosineSimilarity([1, 0], [-1, 0])).toBeCloseTo(-1);
    });

    it("ignores vector length", () => {
        expect(cosineSimilarity([1, 2], [2, 4])).toBeCloseTo(1);
    });

    it("matches the hand-calculated value", () => {
        expect(cosineSimilarity([1, 2, 3], [4, 5, 6])).toBeCloseTo(0.9746, 3);
    });

    it("throws on different lengths", () => {
        expect(() => cosineSimilarity([1, 2], [1, 2, 3])).toThrow();
    });

    it("throws on a zero vector", () => {
        expect(() => cosineSimilarity([0, 0], [1, 2])).toThrow();
    });
});