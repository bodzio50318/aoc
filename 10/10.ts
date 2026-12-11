import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';


function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd()

    const listOfMazes = input.split(/\r?\n\s*\r?\n/)


    let result = 1
    for (let maze of listOfMazes) {
        let path = 0
        const splitedMazes = generateMatrices(maze)
        for (let subMaze of splitedMazes) {
            path += findShortestPath(subMaze)
        }
        // console.log(path)
        result = result * path
    }

    console.log(result)

}
if (import.meta.main) {
    main();
}

type Point = {
    x: number
    y: number
}

type State = {
    cordinates: Point
    distance: number
}


function findShortestPath(matrix: string[][]): number {

    const visited: Set<string> = new Set()
    const queue: State[] = []

    const [start, finish] = findstartAndFinish(matrix)
    // console.log(start)
    // console.log(finish)

    visited.add(parsePoint(start))
    queue.push({ cordinates: start, distance: 0 })


    while (queue.length > 0) {
        const currentElement = queue.shift()

        if (currentElement === undefined) throw ("Illegal")
        if (currentElement.cordinates.x === finish.x && currentElement.cordinates.y === finish.y) {
            return currentElement.distance
        }

        const neighbours = getNeighbours(currentElement.cordinates, matrix)
        for (let n of neighbours) {

            if (visited.has(parsePoint(n))) continue

            queue.push({
                cordinates: n,
                distance: currentElement.distance + 1
            })
            visited.add(parsePoint(n))
        }
    }


    throw ("Path not found")
}

function getNeighbours(currentElement: Point, matrix: string[][]): Point[] {
    const neighbours: Point[] = []

    const up = matrix[currentElement.y - 1][currentElement.x]
    if (up !== "#") neighbours.push({
        x: currentElement.x,
        y: currentElement.y - 1
    })


    const down = matrix[currentElement.y + 1][currentElement.x]
    if (down !== "#") neighbours.push({
        x: currentElement.x,
        y: currentElement.y + 1
    })

    const left = matrix[currentElement.y][currentElement.x - 1]
    if (left !== "#") neighbours.push({
        x: currentElement.x - 1,
        y: currentElement.y
    })

    const right = matrix[currentElement.y][currentElement.x + 1]
    if (right !== "#") neighbours.push({
        x: currentElement.x + 1,
        y: currentElement.y
    })

    return neighbours
}



function parsePoint(point: Point): string {
    return point.x + "," + point.y
}

function findstartAndFinish(matrix: string[][]): [Point, Point] {
    let start: Point | undefined
    let finish: Point | undefined

    for (let i = 0; i < matrix[0].length; i++) {
        for (let j = 0; j < matrix.length; j++) {
            if (matrix[j][i] === "@") {
                start = {
                    x: i,
                    y: j
                }
            }
            if (matrix[j][i] === "S") {
                finish = {
                    x: i,
                    y: j
                }
            }
        }
    }


    if (start === undefined || finish === undefined) throw ("error")
    return [start, finish]
}

function generateMatrices(input: string): string[][][] {
    const lines = input.split(/\r?\n/)

    const dividers = findDiveders(lines)

    const result: string[][][] = []

    for (let i = 0; i + 1 < dividers.length; i++) {
        const subTable = returnMatrixBasedOnDivider(lines, dividers[i], dividers[i + 1])
        // console.table(subTable)
        result.push(subTable)
    }

    return result
}

function findDiveders(input: string[]): number[] {
    const dividers: number[] = []
    for (let i = 0; i < input[0].length; i++) {
        if (input[1][i] === "#") {
            for (let j = 2; j < input.length; j++) {
                if (input[j][i] !== "#") break

                if (j === input.length - 1) dividers.push(i)
            }
        }
    }
    return dividers
}

function returnMatrixBasedOnDivider(input: string[], start: number, finish: number): string[][] {
    const result: string[][] = []
    for (let line of input) {
        const subLine = line.substring(start, finish + 1)

        result.push(subLine.split(''))
    }
    // console.table(result)
    return result
}