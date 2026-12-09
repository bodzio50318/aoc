import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';


type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT" | "#" | "ANY"
type Field = {
    directions: Direction[]
}



function parseInput(input: string): Field[][] {
    const result: Field[][] = []
    const rows = input.split(/\r?\n/)
    for (let row of rows) {
        const splitedRow = row.split('')
        const pasedRow: Field[] = []
        for (let stringValue of splitedRow) {
            switch (stringValue) {
                case ".":
                    const any: Field = {
                        directions: ["ANY"]
                    }
                    pasedRow.push(any)
                    break
                case "#":
                    const noGo: Field = {
                        directions: ["#"]
                    }
                    pasedRow.push(noGo)
                    break
                case "-":
                    const lf: Field = {
                        directions: ["LEFT", "RIGHT"]
                    }
                    pasedRow.push(lf)
                    break
                case "F":
                    const rd: Field = {
                        directions: ["RIGHT", "DOWN"]
                    }
                    pasedRow.push(rd)
                    break
                case "L":
                    const ur: Field = {
                        directions: ["UP", "RIGHT"]
                    }
                    pasedRow.push(ur)
                    break
                case "7":
                    const dl: Field = {
                        directions: ["DOWN", "LEFT"]
                    }
                    pasedRow.push(dl)
                    break
                case "J":
                    const ul: Field = {
                        directions: ["UP", "LEFT"]
                    }
                    pasedRow.push(ul)
                    break
                case "|":
                    const ud: Field = {
                        directions: ["UP", "DOWN"]
                    }
                    pasedRow.push(ud)
                    break
                default: throw ("Illegal inputS")



            }
        }
        result.push(pasedRow)
    }
    return result
}

function fieldToString(input: Field | undefined): string {
    if (input === undefined) return ""
    if (input.directions.includes("#")) return "#"
    if (input.directions.includes("ANY")) return "."
    if (input.directions.includes("UP") && input.directions.includes("DOWN")) return "|"
    if (input.directions.includes("LEFT") && input.directions.includes("RIGHT")) return "-"
    if (input.directions.includes("DOWN") && input.directions.includes("RIGHT")) return "F"
    if (input.directions.includes("DOWN") && input.directions.includes("LEFT")) return "7"
    if (input.directions.includes("UP") && input.directions.includes("RIGHT")) return "L"
    if (input.directions.includes("UP") && input.directions.includes("LEFT")) return "J"

    throw ("Illegal state")
}

function printBoard(matrix: Field[][]): void {
    const width = matrix[0].length;
    const padding = String(
        Math.max(matrix.length - 1, width - 1)
    ).length;

    const format = (value: string | number) =>
        String(value).padStart(padding);

    // Column headers
    console.log(
        " ".repeat(padding) + " │ " +
        Array.from({ length: width }, (_, i) => format(i)).join(" ")
    );

    // Separator
    console.log(
        "─".repeat(padding + 1) + "┼" +
        "─".repeat(width * (padding + 1) + 1)
    );

    // Rows
    matrix.forEach((row, i) => {
        console.log(
            format(i) + " │ " +
            row.map(fieldToString).map(format).join(" ")
        );
    });
}

function updateIfExact(x: number, y: number, matrix: Field[][]): boolean {
    if (!matrix[y][x].directions.includes("ANY")) return false

    let shapes: Field[] = [
        { directions: ["UP", "DOWN"] },
        { directions: ["LEFT", "RIGHT"] },
        { directions: ["RIGHT", "DOWN"] },
        { directions: ["DOWN", "LEFT"] },
        { directions: ["UP", "RIGHT"] },
        { directions: ["UP", "LEFT"] }
    ];
    const up = checkUp(x, y, matrix)
    const down = checkDown(x, y, matrix)
    const left = checkLeft(x, y, matrix)
    const right = checkRight(x, y, matrix)
    // console.log(up, down, left, right)

    if (up === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("UP"))
    } else if (up == 1) {
        shapes = shapes.filter((value) => value.directions.includes("UP"))
    }

    if (down === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("DOWN"))
    } else if (down == 1) {
        shapes = shapes.filter((value) => value.directions.includes("DOWN"))
    }

    if (left === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("LEFT"))
    } else if (left == 1) {
        shapes = shapes.filter((value) => value.directions.includes("LEFT"))
    }

    if (right === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("RIGHT"))
    } else if (right == 1) {
        shapes = shapes.filter((value) => value.directions.includes("RIGHT"))
    }

    if (shapes.length === 1) {
        matrix[y][x] = shapes[0]
        return true
    }

    return false

}


function checkUp(x: number, y: number, matrix: Field[][]): number {
    let newY = y - 1;
    if (newY < 0) return -1

    const constUpperField = matrix[newY][x]

    if (constUpperField.directions.includes("DOWN")) return 1
    if (constUpperField.directions.includes("#")) return -1
    if (constUpperField.directions.includes("ANY")) return 0

    return -1
}

function checkDown(x: number, y: number, matrix: Field[][]): number {
    let newY = y + 1;
    if (newY >= matrix.length) return -1

    const constUpperField = matrix[newY][x]
    // console.log("lower: " + matrix[newY][x])
    if (constUpperField.directions.includes("UP")) return 1
    if (constUpperField.directions.includes("#")) return -1
    if (constUpperField.directions.includes("ANY")) return 0

    return -1
}



function checkLeft(x: number, y: number, matrix: Field[][]): number {
    let newX = x - 1;
    if (newX < 0) return -1

    const constUpperField = matrix[y][newX]
    // console.log("lower: " + matrix[newY][x])
    if (constUpperField.directions.includes("RIGHT")) return 1
    if (constUpperField.directions.includes("#")) return -1
    if (constUpperField.directions.includes("ANY")) return 0

    return -1
}

function checkRight(x: number, y: number, matrix: Field[][]): number {
    let newX = x + 1;
    if (newX >= matrix[y].length) return -1
    const constUpperField = matrix[y][newX]
    // console.log("lower: " + matrix[newY][x])
    if (constUpperField.directions.includes("LEFT")) return 1
    if (constUpperField.directions.includes("#")) return -1
    if (constUpperField.directions.includes("ANY")) return 0

    return -1
}

function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd()

    const matrix = parseInput(input)
    printBoard(matrix)

    updateMatrix(matrix)

    printBoard(matrix)
    console.log(countPrintTime(matrix))


}
if (import.meta.main) {
    main();
}
function countPrintTime(matrix: Field[][]): number {
    let printTime = 0
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[0].length; j++) {
            const factor = 1 + j + (1000 * i)
            // console.log(matrix[j][i])
            switch (fieldToString(matrix[j][i])) {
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

function updateMatrix(matrix: Field[][]) {

    while (true) {
        let updated = false
        for (let i = 0; i < matrix.length; i++) {
            for (let j = 0; j < matrix[0].length; j++) {
                const result = updateIfExact(j, i, matrix)
                if (updated === false && result === true) {
                    updated = true
                }
                // console.table(matrix)
                // console.log("----")

            }
        }
        printBoard(matrix)
        if (updated === false) break
    }
}

// function updateIfExact(x: number, y: number, matrix: string[][]): boolean {
//     if (matrix[y][x] !== ".") return false

//     const freedoms = calculateFreedom(x, y, matrix)

//     if (freedoms.length == 3) {
//         if (canPutDash(x, y, matrix)) { matrix[y][x] = "-"; return true }
//         if (canPutPipe(x, y, matrix)) { matrix[y][x] = "|"; return true }
//         if (canPutSeven(x, y, matrix)) { matrix[y][x] = "7"; return true }
//         if (canPutF(x, y, matrix)) { matrix[y][x] = "F"; return true }
//         if (canPutL(x, y, matrix)) { matrix[y][x] = "L"; return true }
//         if (canPutJ(x, y, matrix)) { matrix[y][x] = "J"; return true }
//         return false
//     }

//     if (freedoms.length == 2) {
//         if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "|"; return true }
//         if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "LEFT")) { matrix[y][x] = "J"; return true }
//         if (freedoms.find((v) => v === "UP") && freedoms.find((v) => v === "RIGHT")) { matrix[y][x] = "L"; return true }


//         if (freedoms.find((v) => v === "LEFT") && freedoms.find((v) => v === "RIGHT")) { matrix[y][x] = "-"; return true }
//         if (freedoms.find((v) => v === "LEFT") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "7"; return true }

//         if (freedoms.find((v) => v === "RIGHT") && freedoms.find((v) => v === "DOWN")) { matrix[y][x] = "F"; return true }

//         return false
//     }


//     return false
// }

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
