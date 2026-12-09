import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';


type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT"

function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd()

    const matrix = parseInput(input)
    console.table(matrix)

    updateMatrix(matrix)


    console.table(matrix)
    console.table(countPrintTime(matrix))


    // console.log(calculateFreedom(1, 2, matrix))
    // console.log(calculateFreedom(0, 0, matrix))

    // updateIfExact(0, 0, matrix)


    // console.log(calculateFreedom(0, 0, matrix))
    // console.log(calculateFreedom(3, 1, matrix))
    // console.log(calculateFreedom(0, 5, matrix))
    // console.log(calculateFreedom(4, 5, matrix))
    // console.log(calculateFreedom(4, 4, matrix))
}
if (import.meta.main) {
    main();
}
function countPrintTime(matrix: string[][]): number {
    let printTime = 0
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[0].length; j++) {
            const factor = 1 + j + (1000 * i)
            // console.log(matrix[j][i])
            switch (matrix[j][i]) {
                case "|":
                    printTime += 2 * factor
                    break
                case "-":
                    printTime += 3 * factor
                    break
                case "F":
                    printTime += 5 * factor
                    break
                case "7":
                    printTime += 7 * factor
                    break
                case "L":
                    printTime += 11 * factor
                    break
                case "J":
                    printTime += 13 * factor
                    break
            }
        }
    }
    return printTime
}

function updateMatrix(matrix: string[][]) {



    while (true) {
        let updated = false
        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[0].length; j++) {
                const result = updateIfExact(j, i, matrix)
                if (updated === false && result === true) {
                    updated = true
                }
                // console.table(matrix)
                console.log("----")

            }
        }
        console.table(matrix)
        if (updated === false) break
    }
}

function updateIfExact(x: number, y: number, matrix: string[][]): boolean {
    if (matrix[y][x] !== ".") return false

    const freedoms = calculateFreedom(x, y, matrix)

    if (freedoms.length == 3) {
        if (canPutDash(x, y, matrix)) { matrix[y][x] = "-"; return true }
        if (canPutPipe(x, y, matrix)) { matrix[y][x] = "|"; return true }
        if (canPutSeven(x, y, matrix)) { matrix[y][x] = "7"; return true }
        if (canPutF(x, y, matrix)) { matrix[y][x] = "F"; return true }
        if (canPutL(x, y, matrix)) { matrix[y][x] = "L"; return true }
        if (canPutJ(x, y, matrix)) { matrix[y][x] = "J"; return true }
        return false
    }

    if (freedoms.length == 2) {
        if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "|"; return true }
        if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "LEFT")) { matrix[y][x] = "J"; return true }
        if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "RIGHT")) { matrix[y][x] = "L"; return true }


        if (freedoms.find((v) => v === "LEFT") && freedoms.find((v) => v === "RIGHT")) { matrix[y][x] = "-"; return true }
        if (freedoms.find((v) => v === "LEFT") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "7"; return true }

        if (freedoms.find((v) => v === "RIGHT") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "F"; return true }

        return false
    }


    return false
}

export function canPutDash(x: number, y: number, matrix: string[][]): boolean {

    if (checkIfIsOneOf(x, y - 1, matrix, ["J", "L", "|"]) || checkIfIsOneOf(x, y + 1, matrix, ["J", "7", "|"])) return false
    if (checkIfIsOneOf(x - 1, y, matrix, ["F", "L", "-"]) && checkIfIsOneOf(x + 1, y, matrix, ["7", "J", "-"])) return true
    return false
}


function canPutPipe(x: number, y: number, matrix: string[][]): boolean {
    if (checkIfIsOneOf(x, y - 1, matrix, ["7", "F", "|"]) || checkIfIsOneOf(x, y + 1, matrix, ["J", "L", "|"])) return false
    if (checkIfIsOneOf(x, y - 1, matrix, ["7", "F", "|"]) && checkIfIsOneOf(x, y + 1, matrix, ["J", "L", "|"])) return true
    return false
}

function canPutSeven(x: number, y: number, matrix: string[][]): boolean {
    // if (checkIfIsOneOf(x , y+1, matrix, ["F", "-", "L"]) || checkIfIsOneOf(x, y + 1, matrix, ["|", "J", "L"])) return false
    if (checkIfIsOneOf(x - 1, y, matrix, ["F", "-", "L"]) && checkIfIsOneOf(x, y + 1, matrix, ["|", "J", "L"])) return true

    return false
}

function canPutF(x: number, y: number, matrix: string[][]): boolean {
    if (checkIfIsOneOf(x + 1, y, matrix, ["|", "L", "J"]) && checkIfIsOneOf(x, y + 1, matrix, ["7", "-", "J"])) return true

    return false
}
function canPutL(x: number, y: number, matrix: string[][]): boolean {
    if (checkIfIsOneOf(x, y - 1, matrix, ["|", "7", "F"]) && checkIfIsOneOf(x + 1, y, matrix, ["-", "7", "J"])) return true

    return false
}
function canPutJ(x: number, y: number, matrix: string[][]): boolean {
    if (checkIfIsOneOf(x - 1, y, matrix, ["L", "-", "F"]) && checkIfIsOneOf(x, y - 1, matrix, ["|", "7", "F"])) return true

    return false
}



function checkIfIsOneOf(x: number, y: number, matrix: string[][], what: string[]): boolean {
     if (checkIMatrixIs(x, y, matrix, "*")) return true
    for (let one of what) {
        if (checkIMatrixIs(x, y, matrix, one)) return true
    }
    return false
}


function checkIMatrixIs(x: number, y: number, matrix: string[][], what: string): boolean {
    if (y < 0) return false
    if (x < 0) return false

    if (y >= matrix.length) return false
    if (x >= matrix[y].length) return false

    if (matrix[y][x] === what) return true

    return false
}

function parseInput(input: string): string[][] {
    const result: string[][] = []
    const rows: string[] = input.split(/\r?\n/)
    for (let row of rows) {
        const splitedRow = row.split('')
        result.push(splitedRow)
    }
    return result
}

function calculateFreedom(x: number, y: number, matrix: string[][]): Direction[] {
    // console.log(x, y)
    const directions: Direction[] = []

    if (checkUp(x, y, matrix)) directions.push("UP")
    if (checkDown(x, y, matrix)) directions.push("DOWN")
    if (checkLeft(x, y, matrix)) directions.push("LEFT")
    if (checkRight(x, y, matrix)) directions.push("RIGHT")


    return directions
}

function checkUp(x: number, y: number, matrix: string[][]): boolean {
    let newY = y - 1;
    if (newY < 0) return false

    // console.log("uper: " + matrix[newY][x])
    if (matrix[newY][x] === "#") return false
    if (matrix[newY][x] === "L") return false
    if (matrix[newY][x] === "-") return false
    if (matrix[newY][x] === "J") return false

    return true
}

function checkDown(x: number, y: number, matrix: string[][]): boolean {
    let newY = y + 1;
    if (newY >= matrix.length) return false

    // console.log("lower: " + matrix[newY][x])
    if (matrix[newY][x] === "#") return false
    if (matrix[newY][x] === "F") return false
    if (matrix[newY][x] === "-") return false
    if (matrix[newY][x] === "7") return false

    return true
}

function checkLeft(x: number, y: number, matrix: string[][]): boolean {
    let newX = x - 1;
    if (newX < 0) return false

    // console.log("lower: " + matrix[newY][x])
    if (matrix[y][newX] === "#") return false
    if (matrix[y][newX] === "J") return false
    if (matrix[y][newX] === "|") return false
    if (matrix[y][newX] === "7") return false

    return true
}

function checkRight(x: number, y: number, matrix: string[][]): boolean {
    let newX = x + 1;
    if (newX >= matrix[y].length) return false

    // console.log("lower: " + matrix[newY][x])
    if (matrix[y][newX] === "#") return false
    if (matrix[y][newX] === "F") return false
    if (matrix[y][newX] === "|") return false
    if (matrix[y][newX] === "L") return false

    return true
}