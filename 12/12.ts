import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';

type Direction = "N" | "S" | "E" | "W";

type Connection = {
    from: Direction;
    to: Direction;
    distance: number;
};

type Position = {
    x: number;
    y: number;
};

const roomSize = 5
const doorId = 2


const doors: Record<Direction, Position> = {
    N: { x: door, y: 0 },
    S: { x: 2, y: 4 },
    E: { x: 4, y: 2 },
    W: { x: 0, y: 2 }
};

class Room {
    readonly name: string;
    readonly mundane: string[][];
    readonly recursive: string[][];

    constructor(
        name: string,
        mundane: string[][],
        recursive: string[][]
    ) {
        this.name = name;
        this.mundane = mundane;
        this.recursive = recursive;
    }
}

function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd();

    const rooms = parseInput(input)
    console.log(rooms)

}
if (import.meta.main) {
    main();
}

function parseInput(input: string): Map<string, Room> {
    const result: Map<string, Room> = new Map()

    const lines = input.split(/\r?\n/)

    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes("Room")) {
            const key = lines[i].split(" ")[1].trim()[1]
            // console.log(key)
            const recursive = lines.slice(i + 2, i + 2 + roomSize).map((r) => r.split(''))
            // console.table(recursive)

            const mundane = lines.slice(i + 3 + roomSize, i + 3 + (2 * roomSize)).map((r) => r.split(''))
            // console.table(mundane)

            result.set(key, { name: key, recursive: recursive, mundane: mundane })
        }
    }

    return result
}

