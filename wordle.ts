export const wordle = (target: string, guess: string): string => {

    const EXPECTED_LENGTH = 5

    if (target.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    let result = ""

    for (let i = 0; i < 5; i++) {
        if (target[i] === guess[i]) result += "2";
        else if (target.includes(guess[i])) result += 1;
        else result += "0";
    }

    return result;
};