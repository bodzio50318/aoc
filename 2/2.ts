import { readFileSync } from 'node:fs';
import { join } from 'node:path';

let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd()


console.log(input);

let postion: number = 0;
let distance: number = 0;

const map = new Map<string, number>([["r", 0], ["o", 1], ["y", 2], ["g", 3], ["b", 4], ["v", 5]])
// First part
// for (const letter of input) {
//     // console.log(letter);
//     const target = map.get(letter)

//     if (target === undefined) {
//         throw new Error(`Missing value for key`);
//     }
//     let step=0;
//     if (target === postion) {
//         step=6
//     }
//     else if (target > postion){
//         step=target-postion;
//     }
//      else if (target < postion){
//        step=6-(postion-target);
//     }
//     distance+=step;
//     postion=target;
//     // console.log(step);
//  }
// console.log(distance);

//
// Second part
postion = 0;
distance = 0;
const reversed = new Map(
    [...map].map(([key, value]) => [value, key])
);

while (input.length > 0) {
    let currentLetter = reversed.get(postion);
    if (currentLetter === undefined) {
        throw new Error(`Missing value for key`);
    }
    const index = input.indexOf(currentLetter);
    if (index !== -1) {
        distance += 6;
        input = input.slice(0, index) + input.slice(index + 1);
    }
    else {
        let nextPosition = getNextPosition(input, postion)

        if (nextPosition > postion) {
            distance += (nextPosition - postion)
        } else {
            distance += (6 - (postion - nextPosition))
        }
        const nextLetter = reversed.get(nextPosition);
        if (nextLetter === undefined) {
            throw new Error(`Missing value for key`);
        }
        input = input.replace(nextLetter, "");
        postion=nextPosition;
    }
}
console.log(distance);



function getNextPosition(input: string, currentPosition: number): number {
    for (let i = 5; i > 0; i--) {
        const nextPosition = (currentPosition + i) % 6;
        const nextLetter = reversed.get(nextPosition);
        if (nextLetter === undefined) {
            throw new Error(`Missing value for key`);
        }
        const index = input.indexOf(nextLetter);
        if (index !== -1) {
            console.log("Next letter is: " + nextLetter)
            return nextPosition;
        }
    }
    throw ("Illegal state")
}