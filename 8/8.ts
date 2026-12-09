import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';

type State = {
    curentString: string;
    iteration: number;
}

function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd().split(/\r?\n/)

    const seed = input[0].split(":")[1].trim()
    let start = parseInt(input[1].split(":")[1].trim())
    const length = parseInt(input[2].split(":")[1].trim())

    console.log(seed)
    console.log(start)
    console.log(length)

    start = start + 100000000000000

    const initialState: State = {
        iteration: 1,
        curentString: seed
    }
    let currentLength = seed.length
    let currentState = initialState
    while (currentLength < start + length) {
        currentState = execute(currentState)
        currentLength = currentState.iteration + currentState.curentString.length

        console.log("Lenght: " + currentLength)
        console.log("-----------------------------------")
        console.log()

    }

    console.log("Final state strng: ", currentState.curentString)
    console.log("Final state iteration: ", currentState.iteration)
    const password = currentState.curentString.substring(start-currentState.iteration, start-currentState.iteration+length)
    console.log(password)
}
if (import.meta.main) {
    main();
}

function execute(input: State): State {


    const change = input.curentString.substring(0, input.iteration)
    console.log("Change: " + change)
    const newString = input.curentString + change.split('').reverse().join('')
    console.log("NewString: " + newString)

    const cutToSize = newString.substring(1)
    console.log("CutToSize: " + cutToSize)

    const newState: State = {
        curentString: cutToSize,
        iteration: input.iteration + 1,
    }
    console.log("NewStateString: " + newState.curentString)
    console.log("Iteration: " + newState.iteration)
    return newState
}

// function geeneratePasswordBase(seed: string, length: number) {
//     let currentBase = seed
//     let step = 1
//     while (currentBase.length < length) {
//         currentBase = executeNth(currentBase, step)
//         step++
//     }
//     return currentBase
// }



