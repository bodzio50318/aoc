import { readFileSync } from 'node:fs';
import { join } from 'node:path';

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT" | "#" | "ANY"
type Field = {
    directions: Direction[]
}

function parseInput(input: string): Field[][] {
    const result: Field[][] = []
    const rows = input.split(/\r?\n/)
    for (let row of rows) {
        const splitRow = row.split('')
        const parsedRow: Field[] = []
        for (let stringValue of splitRow) {
            switch (stringValue) {
                case ".":
                    const any: Field = {
                        directions: ["ANY"]
                    }
                    parsedRow.push(any)
                    break
                case "#":
                    const noGo: Field = {
                        directions: ["#"]
                    }
                    parsedRow.push(noGo)
                    break
                case "-":
                    const lf: Field = {
                        directions: ["LEFT", "RIGHT"]
                    }
                    parsedRow.push(lf)
                    break
                case "F":
                    const rd: Field = {
                        directions: ["RIGHT", "DOWN"]
                    }
                    parsedRow.push(rd)
                    break
                case "L":
                    const ur: Field = {
                        directions: ["UP", "RIGHT"]
                    }
                    parsedRow.push(ur)
                    break
                case "7":
                    const dl: Field = {
                        directions: ["DOWN", "LEFT"]
                    }
                    parsedRow.push(dl)
                    break
                case "J":
                    const ul: Field = {
                        directions: ["UP", "LEFT"]
                    }
                    parsedRow.push(ul)
                    break
                case "|":
                    const ud: Field = {
                        directions: ["UP", "DOWN"]
                    }
                    parsedRow.push(ud)
                    break
                default: throw new Error(`Illegal input: ${stringValue}`)
            }
        }
        result.push(parsedRow)
    }
    return result
}

function fieldToString(input: Field): string {
    if (input.directions.includes("#")) return "#"
    if (input.directions.includes("ANY")) return "."
    if (input.directions.includes("UP") && input.directions.includes("DOWN")) return "|"
    if (input.directions.includes("LEFT") && input.directions.includes("RIGHT")) return "-"
    if (input.directions.includes("DOWN") && input.directions.includes("RIGHT")) return "F"
    if (input.directions.includes("DOWN") && input.directions.includes("LEFT")) return "7"
    if (input.directions.includes("UP") && input.directions.includes("RIGHT")) return "L"
    if (input.directions.includes("UP") && input.directions.includes("LEFT")) return "J"

    throw new Error("Illegal state")
}

function printBoard(matrix: Field[][]): void {
    const width = matrix[0].length;
    const padding = String(
        Math.max(matrix.length - 1, width - 1)
    ).length;

    const format = (value: string | number) =>
        String(value).padStart(padding);

    console.log(
        " ".repeat(padding) + " │ " +
        Array.from({ length: width }, (_, i) => format(i)).join(" ")
    );

    console.log(
        "─".repeat(padding + 1) + "┼" +
        "─".repeat(width * (padding + 1) + 1)
    );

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

    if (up === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("UP"))
    } else if (up === 1) {
        shapes = shapes.filter((value) => value.directions.includes("UP"))
    }

    if (down === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("DOWN"))
    } else if (down === 1) {
        shapes = shapes.filter((value) => value.directions.includes("DOWN"))
    }

    if (left === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("LEFT"))
    } else if (left === 1) {
        shapes = shapes.filter((value) => value.directions.includes("LEFT"))
    }

    if (right === -1) {
        shapes = shapes.filter((value) => !value.directions.includes("RIGHT"))
    } else if (right === 1) {
        shapes = shapes.filter((value) => value.directions.includes("RIGHT"))
    }

    if (shapes.length === 1) {
        matrix[y][x] = shapes[0]
        return true
    }

    return false

}

function checkUp(x: number, y: number, matrix: Field[][]): number {
    const newY = y - 1;
    if (newY < 0) return -1

    const neighbor = matrix[newY][x]

    if (neighbor.directions.includes("DOWN")) return 1
    if (neighbor.directions.includes("#")) return -1
    if (neighbor.directions.includes("ANY")) return 0

    return -1
}

function checkDown(x: number, y: number, matrix: Field[][]): number {
    const newY = y + 1;
    if (newY >= matrix.length) return -1

    const neighbor = matrix[newY][x]
    if (neighbor.directions.includes("UP")) return 1
    if (neighbor.directions.includes("#")) return -1
    if (neighbor.directions.includes("ANY")) return 0

    return -1
}

function checkLeft(x: number, y: number, matrix: Field[][]): number {
    const newX = x - 1;
    if (newX < 0) return -1

    const neighbor = matrix[y][newX]
    if (neighbor.directions.includes("RIGHT")) return 1
    if (neighbor.directions.includes("#")) return -1
    if (neighbor.directions.includes("ANY")) return 0

    return -1
}

function checkRight(x: number, y: number, matrix: Field[][]): number {
    const newX = x + 1;
    if (newX >= matrix[y].length) return -1
    const neighbor = matrix[y][newX]
    if (neighbor.directions.includes("LEFT")) return 1
    if (neighbor.directions.includes("#")) return -1
    if (neighbor.directions.includes("ANY")) return 0

    return -1
}

function main(): void {

    const input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd()

    const matrix = parseInput(input)
    // printBoard(matrix)

    updateMatrix(matrix)

    // printBoard(matrix)
    console.log(countPrintTime(matrix))

}
function countPrintTime(matrix: Field[][]): number {
    let printTime = 0
    for (let y = 0; y < matrix.length; y++) {
        for (let x = 0; x < matrix[y].length; x++) {
            const factor = 1 + y + (1000 * x)
            switch (fieldToString(matrix[y][x])) {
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

function updateMatrix(matrix: Field[][]): void {

    while (true) {
        let updated = false
        for (let y = 0; y < matrix.length; y++) {
            for (let x = 0; x < matrix[y].length; x++) {
                if (updateIfExact(x, y, matrix)) {
                    updated = true
                }
            }
        }
        if (updated === false) break
    }
}

if (import.meta.main) {
    main();
}
