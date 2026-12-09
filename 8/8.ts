import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';



function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd().split(/\r?\n/)

    const seed = input[0].split(":")[1].trim()
    let start = parseInt(input[1].split(":")[1].trim())
    const length = parseInt(input[2].split(":")[1].trim())

    // console.log(seed)
    // console.log(start)
    // console.log(length)

    start = start + 100000000000000-1
    const minimalBaseLength = start + length

    let pass = new String()
    for(let i=start;i<start+length;i++){
        pass=pass+findFromSeed(seed,i)
    }
    console.log(pass)
}

if (import.meta.main) {
    main();
}

function findFromSeed(seed: string, position: number): string {
    let currentPosition = position
    while (currentPosition >= seed.length) {
        currentPosition = findSourcePosition(seed.length, currentPosition)
    }
    const result = seed.at(currentPosition)
    if (result === undefined) throw ("Illegal")
    return result
}

function findSourcePosition(seedLength: number, position: number): number {
    const step = findStep(seedLength, position + 1)
    const lengthBefore = getLengthAfterStep(seedLength, step - 1)
    const lengthAfter = getLengthAfterStep(seedLength, step)

    const sourceEnd = (step - 1) + (step - 1); // 6
    const offset = position - lengthBefore;  // 1

    console.log(sourceEnd - offset)
    return sourceEnd - offset;
}


function getLengthAfterStep(
    seedLength: number,
    step: number
): number {
    return seedLength + step * (step + 1) / 2;
}


function findStep(
    seedLength: number,
    position: number
): number {
    let low = 0
    let high = 100000000000000
    let step = Math.floor(high / 2)
    while (low < high) {
        const step = Math.floor((low + high) / 2);
        const currentLenght = getLengthAfterStep(seedLength, step)


        if (currentLenght >= position) {
            high = step
        } else {
            low = step + 1
        }


    }
    return high
}

