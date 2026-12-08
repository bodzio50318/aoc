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

    console.log(seed)
    console.log(start)
    console.log(length)

    start = start + 100000000000000
    const minimalBaseLength = start + length
    const passwordBase = geeneratePasswordBase(seed, minimalBaseLength)
    console.log(passwordBase)
    const password = passwordBase.substring(start - 1, start + length - 1)
    console.log(password)
}

if (import.meta.main) {
    main();
}

function executeNth(input: string, n: number): string {
    const change = input.substring(n - 1, 2 * n - 1)
    return input + change.split('').reverse().join('')
}

function geeneratePasswordBase(seed: string, length: number) {
    let currentBase = seed
    let step = 1
    while (currentBase.length < length) {
        currentBase = executeNth(currentBase, step)
        step++
    }
    return currentBase
}



