import { readFileSync } from 'node:fs';
import { join } from 'node:path';

let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().split(/\r?\n/);


const treeArray: number[][] = Array.from({ length: input.length }, () =>
    Array(input[0].length).fill(0)
);

for (let i = 0; i < input.length; i++) {
    const row = input[i];
    for (let j = 0; j < row.length; j++) {
        if (row[j] === "#") {
            treeArray[i][j] = 1;
        }
    }
}

const rows = input.length;
const columns = input[0].length;

console.log(input);
console.log(treeArray);

// console.log(getAllRotatedSquares(treeArray,3,0))


let numOfSquares = 0;
for (let i = 0; i < columns; i++) {
    for (let j = 0; j < rows; j++) {
        // numOfSquares += getAllSquaresFromPosition(treeArray, i, j)
        numOfSquares += getAllRotatedSquares(treeArray, i, j)
    }
}
console.log(numOfSquares);

function getAllRotatedSquares(input: number[][], x: number, y: number): number {
    if (input[x][y] == 0) return 0;
    let numSquares = 0;
    for (let i = 0; i < columns; i++) {
        for (let j = 0; j < rows; j++) {
            if (input[i][j] == 0) continue;
            if (j == x && i <= y) continue;

            let xDelta = i - x;
            let yDelta = j - y;

            let x3 = x + yDelta;
            let x4 = i + yDelta;
            let y3 = y - xDelta;
            let y4 = j - xDelta;

            if (x == i && y == j) continue;
            if (xDelta <= 0) continue;
            if (yDelta < 0) continue;
            if (y3 < 0 || y4 < 0) continue;
            if (x3 < 0 || x4 < 0) continue;
            if (x3 >= columns || x4 >= columns) continue;
            if (y3 >= rows || y4 >= rows) continue;

            if (input[x3][y3] == 0) continue;
            if (input[x4][y4] == 0) continue;

            // console.log("------------------")
            // console.log("------------------")
            // console.log("x1: " + x);
            // console.log("y1: " + y);

            // console.log("------------------")
            // console.log("x2: " + i);
            // console.log("y2: " + j);
            // console.log("------------------")


            // console.log("Xdelta: " + xDelta)
            // console.log("Ydelta: " + yDelta)

            // console.log("x3: " + x3);
            // console.log("y3: " + y3);

            // console.log("x4: " + x4);
            // console.log("y4: " + y4);
            // console.log("------------------")
            // console.log("------------------")
            // console.log();
            ++numSquares;
        }
    }
    return numSquares;
}


function getAllSquaresFromPosition(input: number[][], x: number, y: number): number {
    if (input[x][y] == 0) return 0;
    let numberOfSquares = 0;

    for (let i = y + 1; i < columns; i++) {
        if (input[x][i] == 0) continue;
        const delta = i - y;

        if (x + delta >= columns) continue;
        if (y + delta >= rows) continue;

        if (input[x + delta][y] == 1 && input[x + delta][y + delta] == 1) {
            ++numberOfSquares
        }
    }

    return numberOfSquares;
}