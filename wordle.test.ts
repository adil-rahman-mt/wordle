import { wordle } from "./wordle"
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

    test.each([
        ["aaaaa", "aaaaa", "22222"],
        ["bbbbb", "bbbbb", "22222"]
    ])("Returns '22222' when both target and guess are the same words", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });

    test.each([
        ["aaaaa", "bbbbb", "00000"],
        ["aaaaa", "bbbbb", "00000"]
    ])("Returns '00000' when there are no correct letters in the guess", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });

    test.each([
        ["apple", "aruck", "20000"],
        ["tpple", "truck", "20000"]
    ])("Returns expected result when first letter is correct and the remaining are incorrect", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });

    test.each([
        ["apple", "zpzle", "02022"],
        ["abcde", "azcdy", "20220"],
        ["abczy", "afffy", "20002"],
    ])("Returns expected result when letters are in correct position", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });

    test.each([
        ["apple", "pkkkk", "10000"],
        ["abcde", "pcttt", "01000"],
        ["qwert", "atbwk", "01010"],
        ["abcde", "zaaaa", "01000"],
        ["truck", "ccrra", "10100"],
        ["games", "tssgg", "01010"],
        ["aaadb", "ddkaa", "10011"],
    ])("Returns expected result when letters are in target, but in the wrong position", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });

    test.each([
        ["jumps", "spmuj", "11211"],
        ["aabbc", "cabab", "12211"],
        ["aabbc", "cabaz", "12210"],
    ])("Returns expected result when we have a mix of letters in correct position and incorrect position", (target, guess, result) => {
        expect(wordle(target, guess)).toBe(result);
    });
});