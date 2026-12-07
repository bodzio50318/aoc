import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';


export type Command =
    | { type: 'at'; values: number[] }
    | { type: 'move'; values: number[]; source: string }
    | { type: 'between'; values: string[] }
    | { type: 'revBetween'; values: string[] };


function pasrseMove(inputCommand: string): Extract<Command, { type: 'move' }> {
    const [numbers, source] = parseNumeric(inputCommand)
    const command: Command = {
        type: 'move',
        values: numbers,
        source: source
    }
    return command
}


function parseAt(inputCommand: string): Extract<Command, { type: 'at' }> {
    const trimmed = inputCommand.substring(3).trim()
    const numbers = trimmed.split(",").map(n => parseInt(n))

    const command: Command = {
        type: 'at',
        values: numbers,
    }
    return command
}

function parseBet(inputCommand: string): Extract<Command, { type: 'between' }> {
    const trimmed = inputCommand.substring(7).trim()
    const betweenChars = trimmed.split("and").map(n => n.trim())
    const command: Command = {
        type: 'between',
        values: betweenChars,
    }
    return command
}

function parseNumeric(input: string): [number[], string] {
    const splited = input.split("from")
    const stringNubers = splited[0].trim()
    const source = splited[1].trim()

    // console.log(stringNubers)
    // console.log(source)

    const numbers = stringNubers.split(",").map(n => parseInt(n))
    return [numbers, source]
}


// function handleReveresdBeetween(sourceId: string, betweenComand: Extract<Command, { type: 'between' }>) {
//     const command1: Command = {
//         type: 'revBetween',
//         values: [sourceId, betweenComand.values[0]],
//     }
//     addIstructionToMap(betweenComand.values[1], command1)


//     const command2: Command = {
//         type: 'revBetween',
//         values: [sourceId, betweenComand.values[1]],
//     }

//     addIstructionToMap(betweenComand.values[0], command2)
// }

// function addIstructionToMap(origin: string, instruciton: Command) {
//     const value = instructions.get(origin)
//     if (value === undefined) {
//         instructions.set(origin, new Set([instruciton]))
//     } else {
//         instructions.set(origin, value.add(instruciton))
//     }
// }

function handleMoveCommand(knowsPoints: Map<string, [number, number]>, startId: string, command: Extract<Command, { type: 'move' }>) {
    const knowSource = knowsPoints.get(command.source)
    if (knowSource !== undefined) {
        knowsPoints.set(startId, [command.values[0] + knowSource[0], command.values[1] + knowSource[1]])
        removeInstruction(startId, command)
        return
    }
}

export function handleBetwen(knowsPoints: Map<string, [number, number]>, startId: string, command: Extract<Command, { type: 'between' }>) {
    const [source0, source1] = command.values;

    if (!knowsPoints.has(source0)) {
        return
    }

    if (!knowsPoints.has(source1)) {
        return
    }

    const knownSource0 = knowsPoints.get(source0);
    const knownSource1 = knowsPoints.get(source1);

    if (knownSource0 !== undefined && knownSource1 !== undefined) {
        knowsPoints.set(startId, [
            (knownSource0[0] + knownSource1[0]) / 2,
            (knownSource0[1] + knownSource1[1]) / 2
        ]);
        removeInstruction(startId, command)
        return
    }
}

export function handleRev(knowsPoints: Map<string, [number, number]>, startId: string, command: Extract<Command, { type: 'revBetween' }>) {
    const [source0, source1] = command.values;

    if (!knowsPoints.has(source0)) {
        return
    }

    if (!knowsPoints.has(source1)) {
        return
    }

    const knownSource0 = knowsPoints.get(source0);
    const knownSource1 = knowsPoints.get(source1);

    if (knownSource0 !== undefined && knownSource1 !== undefined) {
        const xDelta = knownSource1[0] - knownSource0[0]
        const yDelta = knownSource1[1] - knownSource0[1]
        knowsPoints.set(startId, [knownSource0[0] - xDelta, knownSource0[1] - yDelta]);
        removeInstruction(startId, command)
    }
}

function removeInstruction(startId: string, command: Command) {
    instructions.get(startId)?.delete(command)
    if (instructions.get(startId)?.size == 0) {
        instructions.delete(startId)
    }
}


function traverse(knowsPoints: Map<string, [number, number]>, inProgress: Set<string>, startId: string) {

    traverseCounter++;

    if (traverseCounter % 100000 === 0) {
        console.log({
            calls: traverseCounter,
            resolved: knowsPoints.size,
            inProgress: inProgress.size
        });
    }

    if (knowsPoints.has(startId)) return;
    if (inProgress.has(startId)) return;


    const commands = instructions.get(startId)
    if (commands === undefined) throw ("Illegal")

    const atCommand = [...commands].find(command => command.type === 'at');

    if (atCommand !== undefined) {
        knowsPoints.set(startId, [atCommand.values[0], atCommand.values[1]])
        return
    }

    inProgress.add(startId)
    const moveCommands = [...commands].filter(command => command.type === 'move');

    for (let command of moveCommands) {
        handleMoveCommand(knowsPoints, startId, command)
    }

    const betweenComand = [...commands].filter(command => command.type === 'between');
    for (let command of betweenComand) {
        handleBetwen(knowsPoints, startId, command)
    }

    const revComand = [...commands].filter(command => command.type === 'revBetween');
    for (let command of revComand) {
        handleRev(knowsPoints, startId, command)
    }

    inProgress.delete(startId)
}


function addIndexKey(key: string, map: Map<string, number>) {
    const indextForKey = map.get(key);

    if (indextForKey === undefined) {
        map.set(key, map.size)
    }
}


function getVaueKey(key: string, map: Map<string, number>): number {
    const indextForKey = map.get(key);

    if (indextForKey === undefined) {
        throw undefined
    }
    return indextForKey
}

function generateRow(instruction: Instruction, pointIndexes: Map<string, number>): number[] {
    const row = new Array(pointIndexes.size + 2).fill(0);

    const targetPointIndex = getVaueKey(instruction.target, pointIndexes)
    const command = instruction.command;
    if (command.type === "at") {
        row[targetPointIndex] = 1
        row[pointIndexes.size] = instruction.command.values[0]
        row[pointIndexes.size + 1] = instruction.command.values[1]
        return row
    }

    if (command.type === "between") {
        row[targetPointIndex] = -2

        row[getVaueKey(command.values[0], pointIndexes)] = 1
        row[getVaueKey(command.values[1], pointIndexes)] = 1

        return row
    }
    if (command.type === "move") {
        row[targetPointIndex] = 1
        row[getVaueKey(command.source, pointIndexes)] = -1
        row[pointIndexes.size] = instruction.command.values[0]
        row[pointIndexes.size + 1] = instruction.command.values[1]
        return row
    }

    throw ("Illegal")
}

// ------------------------------------------
// ------------------------------------------
// ------------------------------------------

function addRows(target: number[], source: number[], times: number): number[] {
    const result = new Array(target.length).fill(0);

    for (let i = 0; i < target.length; i++) {
        result[i] = target[i] + source[i] * times
    }

    return result
}

function nomralaizeRow(row: number[], column: number): number[] {
    const result = new Array(row.length).fill(0);
    const div = row[column]
    for (let i = 0; i < row.length; i++) {
        result[i] = row[i] / div
    }

    return result
}

function calculateMutiplier(matrix: number[][], pivotRow: number, targetRow: number, column: number): number {
    return -matrix[targetRow][column] / matrix[pivotRow][column];
}


function findPivot(
    matrix: number[][],
    startRow: number,
    column: number
): number | undefined {
    for (let i = startRow; i < matrix.length; i++) {
        if (matrix[i][column] !== 0) {
            return i
        }
    }
    return undefined
}



////--
type Instruction = {
    target: string;
    command: Command;
};

const instructions: Instruction[] = [];

let traverseCounter = 0;

function main(): void {
    const globalKnowsPoints = new Map<string, [number, number]>();
    const pointIndex = new Map<string, number>();

    const input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd().split(/\r?\n/);

    for (let line of input) {
        // console.log(line)
        const splitedLine = line.split("is")


        const key: string = splitedLine[0].trim()
        // console.log("|" + key + "|")

        const commandString = splitedLine[1].trim()

        if (commandString === undefined) throw ("Error")

        addIndexKey(key, pointIndex)

        switch (commandString.at(0)) {
            case "a":
                const isComand = parseAt(commandString)
                globalKnowsPoints.set(key, [isComand.values[0], isComand.values[1]])
                instructions.push({ target: key, command: isComand })

                break;
            case "b":
                const betweenComand = parseBet(commandString)
                instructions.push({ target: key, command: betweenComand })
                addIndexKey(betweenComand.values[0], pointIndex)
                addIndexKey(betweenComand.values[1], pointIndex)
                break;
            default:
                const moveComand = pasrseMove(commandString)
                instructions.push({ target: key, command: moveComand })
                addIndexKey(moveComand.source, pointIndex)
                break;

        }
    }

    console.log(instructions)
    console.log(pointIndex)
    const matrix: number[][] = instructions.map(instruction =>
        generateRow(instruction, pointIndex)
    );
    // console.table(matrix)
    // console.table(matrix.length)

    const pivots: { row: number; col: number }[] = [];
    let pivotRow = 0;

    for (let col = 0; col < pointIndex.size; col++) {

        const pivot = findPivot(matrix, pivotRow, col)
        // console.log(pivot)

        if (pivot === undefined) continue
        [matrix[pivotRow], matrix[pivot]] = [matrix[pivot], matrix[pivotRow]];

        for (let j = pivotRow + 1; j < matrix.length; j++) {

            const multiplier = calculateMutiplier(matrix, pivotRow, j, col);
            matrix[j] = addRows(matrix[j], matrix[pivotRow], multiplier);
        }

        if (pivotRow === matrix.length) break;
        pivots.push({ row: pivotRow, col: col });
        pivotRow++

    }
    // console.tableconsole.table(matrix)
    // console.table(pivots)


    // for (let i = 0; i < matrix.length; i++) {
    //     for (let j = i + 1; j < matrix.length; j++) {
    //         const mutiplier = calculateMutiplier(matrix, i, j, i)
    //         matrix[j] = addRows(matrix[j], matrix[i], mutiplier)
    //         // console.log(mutiplier)
    //     }
    //     console.table(matrix)
    // }

    for (let pivot of [...pivots].reverse()) {
        for (let j = pivot.row - 1; j >= 0; j--) {
            const mutiplier = calculateMutiplier(matrix, pivot.row, j, pivot.col)
            matrix[j] = addRows(matrix[j], matrix[pivot.row], mutiplier)
        }
        // console.table(matrix)
    }

    for (const { row, col } of pivots) {
        matrix[row] = nomralaizeRow(matrix[row], col);
        // console.table(matrix)
    }

    const xCol = getVaueKey("X", pointIndex);

    const xPivot = pivots.find(pivot => pivot.col === xCol);

    if (xPivot !== undefined) {
        console.log(xPivot);
        console.log(matrix[xPivot.row]);
    } else {
        console.log("No pivot for X");
    }

    const row = matrix[xPivot.row];

    for (const [name, col] of pointIndex) {
        if (Math.abs(row[col]) > 1e-8) {
            console.log(name, row[col]);
        }
    }

    console.log("Result:", row.slice(-2));

}

if (import.meta.main) {
    main();
}



