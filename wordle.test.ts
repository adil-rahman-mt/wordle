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

    test("Returns '00000' when there are no correct letters in the guess", () => {
        expect(wordle("apple", "truck")).toBe("00000");
    });

    test("Returns '20000' when first letter is correct and the remaining are incorrect", () => {
        expect(wordle("apple", "aruck")).toBe("20000");
    });
});