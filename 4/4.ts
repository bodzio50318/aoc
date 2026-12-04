import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// let input = readFileSync(
//     join(import.meta.dirname, 'input.txt'),
//     'utf8'
// ).trimEnd().split(/\r?\n/)


let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().replace(/\r?\n/g, '');



// let  result =0
// for(let line of input){
//     const res= getLenghtForLine(line)
//     console.log(res);
//     result+=res
// }
// console.log(result)

console.log(input)
const res= getLenghtForLine(input)
console.log(res)


function getLenghtForLine(barCode: string): number {
    for (let i = 1; i <= barCode.length; i++) {
        const possibleInstruction = barCode.substring(0, i)
        if (validateInstruction(barCode, possibleInstruction)) {
            return possibleInstruction.length
        }
    }
    throw ("Illegal state")
}


function validateInstruction(barCode: string, possibleInstruction: string): boolean {
    // console.log("Poss isnturcion: " + possibleInstruction)
    for (let i = possibleInstruction.length; i < barCode.length; i += possibleInstruction.length) {
        const nextChunk = barCode.substring(i, i + possibleInstruction.length)
        // console.log(nextChunk)
        const possibleInstructionMatchedAndUpdated = matchAndUpdate(possibleInstruction, nextChunk)
        if (possibleInstructionMatchedAndUpdated === false) {
            return false
        }
        possibleInstruction = possibleInstructionMatchedAndUpdated
    }

    return true
}

function matchAndUpdate(possibleInstruction: string, nextChunk: string): string | false {
    for (let i = 0; i < nextChunk.length; i++) {
        if (possibleInstruction.at(i) == nextChunk.at(i)) continue
        if (nextChunk.at(i) == "?") continue
        if (possibleInstruction.at(i) == "?") { possibleInstruction = possibleInstruction.slice(0, i) + nextChunk.at(i) + possibleInstruction.slice(i + 1); }
        else {
            return false
        }

    }
    return possibleInstruction;
}