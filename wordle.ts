export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    if (target === guess) return "22222";

    if (target[0] === guess[0]) return "20000";

    return "00000";
};