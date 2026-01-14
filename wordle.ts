export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    let result = []

    for (let i = 0; i < 5; i++) {
        if (target[i] === guess[i]) result[i] = "2";
        else result[i] = "0";
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] !== "2") {
            if (target.includes(guess[i])) result[i] = "1";
        };
    };

    return result.join("");
};