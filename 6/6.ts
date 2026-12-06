import { Hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';


let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().split(/\r?\n/)

const graph = new Map<number, Set<number>>()

for (let line of input) {
    // console.log(line)
    const splitedLine = line.split("-")
    const sourceId = parseInt(splitedLine[0])
    const targetIds = splitedLine[1].split(",").map(n => parseInt(n))
    // console.log(sourceId)
    // console.log(targetIds)
    // graph.set(sourceId, targetIds)
    for (let tagetId of targetIds) {
        addEdge(graph, sourceId, tagetId)
        addEdge(graph, tagetId, sourceId)
    }
}

function addEdge(grapgh: Map<number, Set<number>>, from: number, to: number) {
    if (grapgh.has(from)) {
        grapgh.get(from)?.add(to)
    } else {
        grapgh.set(from, new Set([to]))
    }
}

console.log(graph)


// let minValue = Infinity
// let minId = 0


let startId1 = 1
const minLengthMap1 = new Map<number, number>()
minLengthMap1.set(startId1, 0)
traverse(startId1, minLengthMap1, 1)


let startId2 = 2
const minLengthMap2 = new Map<number, number>()
minLengthMap2.set(startId2, 0)
traverse(startId2, minLengthMap2, 1)

let startId3 = 3
const minLengthMap3 = new Map<number, number>()
minLengthMap3.set(startId3, 0)
traverse(startId3, minLengthMap3, 1)

const length1 = minLengthMap1.get(2026)
const length2 = minLengthMap2.get(2026)
const length3 = minLengthMap3.get(2026)

if (length1 === undefined || length2 === undefined || length3 === undefined) throw ("Illegal")

console.log(length1)
console.log(length2)
console.log(length3)

let possibleCordinates = new Set<String>()
let possibleCordinates2 = new Set<String>()
let possibleCordinates3 = new Set<String>()

for (let x = -length1; x <= length1; x++) {
    for (let y: number = -length1; y <= length1; y++) {
        if (Math.abs(x) + Math.abs(y) == length1) {
            possibleCordinates.add(`${47 + x},${30 + y}`)
        }
    }
}
console.log(possibleCordinates)

for (let x = -length2; x <= length2; x++) {
    for (let y: number = -length2; y <= length2; y++) {
        if (Math.abs(x) + Math.abs(y) == length2) {
            if (possibleCordinates.has(`${29 + x},${59 + y}`)) {
                possibleCordinates2.add(`${29 + x},${59 + y}`)
            }
        }
    }
}
console.log(possibleCordinates2)
for (let x = -length3; x <= length3; x++) {
    for (let y: number = -length3; y <= length3; y++) {
        if (Math.abs(x) + Math.abs(y) == length3) {
            if (possibleCordinates2.has(`${56 + x},${35 + y}`)) {
                possibleCordinates3.add(`${56 + x},${35 + y}`)
            }
        }
    }
}

console.log(possibleCordinates3)


const corners = [231, 431, 1066, 1491];

for (const corner of corners) {
    console.log(
        corner,
        minLengthMap1.get(corner),
        minLengthMap2.get(corner),
        minLengthMap3.get(corner)
    );
}

// for (let startPoint of graph) {
//     const startId = startPoint[0]
//     const minLengthMap = new Map<number, number>()
//     minLengthMap.set(startId, 0)
//     traverse(startId, minLengthMap, 1)

//     const max = Math.max(...minLengthMap.values());
//     // if(max<minValue){
//     //     minValue=max
//     //     minId=startId
//     // }
// }

// console.log(minId)


function traverse(startId: number, minLength: Map<number, number>, curentLeght: number) {
    const neighbours = graph.get(startId);
    if (neighbours === undefined) throw ("Illegal:" + startId);
    for (let neighbour of neighbours) {
        if (!minLength.has(neighbour)) {
            minLength.set(neighbour, curentLeght)
            traverse(neighbour, minLength, curentLeght + 1)
        } else {
            const savedLenght = minLength.get(neighbour)
            if (savedLenght === undefined) throw ("illegal")
            if (curentLeght < savedLenght) {
                minLength.set(neighbour, curentLeght)
                traverse(neighbour, minLength, curentLeght + 1)
            }
        }
    }
}


function findPossibleCoordinates(
    length1: number,
    length2: number,
    length3: number
): Set<string> {
    const possibleCoordinates = new Set<string>();
    const possibleCoordinates2 = new Set<string>();
    const possibleCoordinates3 = new Set<string>();

    for (let x = -length1; x <= length1; x++) {
        for (let y = -length1; y <= length1; y++) {
            if (Math.abs(x) + Math.abs(y) === length1) {
                possibleCoordinates.add(`${47 + x},${30 + y}`);
            }
        }
    }

    for (let x = -length2; x <= length2; x++) {
        for (let y = -length2; y <= length2; y++) {
            if (Math.abs(x) + Math.abs(y) === length2) {
                const point = `${29 + x},${59 + y}`;

                if (possibleCoordinates.has(point)) {
                    possibleCoordinates2.add(point);
                }
            }
        }
    }

    for (let x = -length3; x <= length3; x++) {
        for (let y = -length3; y <= length3; y++) {
            if (Math.abs(x) + Math.abs(y) === length3) {
                const point = `${56 + x},${35 + y}`;

                if (possibleCoordinates2.has(point)) {
                    possibleCoordinates3.add(point);
                }
            }
        }
    }

    return possibleCoordinates3;
}

const targets = [231, 431, 1066, 1491, 2026];

for (const target of targets) {
    const length1 = minLengthMap1.get(target);
    const length2 = minLengthMap2.get(target);
    const length3 = minLengthMap3.get(target);

    if (
        length1 === undefined ||
        length2 === undefined ||
        length3 === undefined
    ) {
        throw new Error(`Illegal target: ${target}`);
    }

    const coordinates = findPossibleCoordinates(
        length1,
        length2,
        length3
    );

    console.log(target, [...coordinates]);
}


const cornerDistances = new Map<number, number>();
cornerDistances.set(1491, 0);

traverse(1491, cornerDistances, 1);

console.log(cornerDistances.get(2026));