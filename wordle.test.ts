import {wordle} from "./wordle"
import { describe, test, expect } from "@jest/globals"

describe('Wordle', () => {
    test('Throws an error when target length is not 5', () => {
        expect(() => {
            wordle("target", "guess");
        }).toThrow();
    });

    test('Throws an error when guess length is not 5', () => {
        expect(() => {
            wordle("apple", "guesses");
        }).toThrow();
    });

    test('Does not throw an error when target and guess length are 5', () => {
        expect(() => {
            wordle("apple", "apple");
        }).not.toThrow();
    });

    test("Returns '22222' when both target and guess are the same words", () => {
        expect(wordle("apple", "apple")).toBe("22222");
    });
})