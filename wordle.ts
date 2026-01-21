const EXPECTED_LENGTH = 5

const CORRECT = "2"
const WRONG_POSITION = "1"
const WRONG = "0"

export const wordle = (target_word: string, guess: string): string => {

    if (target_word.length != EXPECTED_LENGTH || guess.length != EXPECTED_LENGTH) {
        throw new Error("Invalid length!");
    };

    let output = "";
    for (let position = 0; position < guess.length; position++) {
        output += getOutputForPosition(position, guess, target_word, output);
    }
    return output;
};

function getAllPositionsOfLetterInWord(letter: string, word: string): number[] {
    let matches = [];
    for (let i = 0; i < word.length; i++) {
        if (word[i] == letter) matches.push(i);
    }
    return matches;
}

function getOutputForPosition(position: number, guess: string, target_word: string, current_output: string) {
    let letter = guess[position];
    let positionsLetterAppears = getAllPositionsOfLetterInWord(letter, target_word);

    if (positionsLetterAppears.length == 0) {
        // letter isn't in the word at all
        return WRONG;
    }

    if (positionsLetterAppears.includes(position)) {
        // letter is in the right place
        return CORRECT
    }

    // letter is in the wrong position
    let numberOfWrongPositionsForThisLetter = target_word.split("").filter((x,p) => x == letter && guess[p] != letter);
    let numberOfWrongGuessesForThisLetterSoFar = guess.substring(0, position).split("").filter((x, i) => x == letter && current_output[i] == WRONG_POSITION);

    if (numberOfWrongPositionsForThisLetter > numberOfWrongGuessesForThisLetterSoFar) {
        // letter is in the word, but in a different position
        return WRONG_POSITION
    }

    // letter is in word, but not this many times
    return WRONG
}

