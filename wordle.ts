export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    let result = [];
    let lettersFound = [];

    for (let i = 0; i < 5; i++) {
        if (target[i] === guess[i]) {
            result[i] = "2";
            lettersFound.push(target[i]);
        }
        else result[i] = "0";
    }

    let lettersRemaining = target

    for (const letter in lettersFound) {
        lettersRemaining = lettersRemaining.replace(letter, "");
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] !== "2") {
            if (lettersRemaining.includes(guess[i])) {
                result[i] = "1"
                lettersRemaining = lettersRemaining.replace(guess[i], "");
            };
        };
    };

    return result.join("");
};