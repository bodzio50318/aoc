import { Hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';


let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().split(/\r?\n/)

const graph = new Map<number,number[]>()

for (let line of input) {
    // console.log(line)
    const splitedLine = line.split("-")
    const sourceId = parseInt(splitedLine[0])
    const targetIds = splitedLine[1].split(",").map(n => parseInt(n))
    // console.log(sourceId)
    // console.log(targetIds)
    graph.set(sourceId,targetIds)
}

console.log(graph)



function traverse(startId:number,currentLenght: number,alreadyVisired:Set<number>):number{

}