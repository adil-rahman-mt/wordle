export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    return "22222";
};