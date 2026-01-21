export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    let result = "00000";
    result = resolveCorrectLetters(target, guess, result);
    result = resolveCorrectLettersInWrongPosition(result, target, guess);
    return result;
};

function resolveCorrectLetters(target: string, guess: string, result: string) :string {
    let resultArray = result.split("");
    for (let i = 0; i < target.length; i++) {
        if (target[i] === guess[i]) {
            resultArray[i] = "2";
        };
    }
    return resultArray.join("");
};

function resolveCorrectLettersInWrongPosition(result: string, target: string, guess: string) {
    let resultArray = result.split("");
    let lettersRemaining = getRemainingLetters(target, resultArray)
    for (let i = 0; i < guess.length; i++) {
        if (resultArray[i] !== "2" && lettersRemaining.includes(guess[i])) {
            resultArray[i] = "1";
            lettersRemaining = lettersRemaining.replace(guess[i], "");
        };
    };
    return resultArray.join("");
};

function getRemainingLetters(target: string, resultArray: string[]) {
    return target.split("").filter((x, idx) => resultArray[idx] !== "2").join("");
}
