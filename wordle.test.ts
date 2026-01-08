import {wordle} from "./wordle"
import { describe, test, expect } from "@jest/globals"

describe('Wordle', () => {
    test('Throws an error when target length is not 5', () => {
        expect(() => {
            wordle("target", "guess");
        }).toThrow();
    });
})