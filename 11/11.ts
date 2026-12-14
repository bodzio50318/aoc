import { readFileSync } from 'node:fs';
import { join, normalize } from 'node:path';



type Command = {
    type: string
    value: number
    logic: number
    logicValue: number
}
type Counter = {
    value: number
}
let mainPorgram: Command[]
function main(): void {

    let input = readFileSync(
        join(import.meta.dirname, 'input.txt'),
        'utf8'
    ).trimEnd();

    mainPorgram = parseInput(input)


    const possibleStarts = findNumberOfstarts(mainPorgram)

    console.log(possibleStarts)

}
if (import.meta.main) {
    main();
}

function findNumberOfstarts(program: Command[], target: number = 2026): number {
    let counter = { value: 0 }

    revreseCommand([...program], target, counter)

    console.log(counter)

    return counter.value
}

function revreseCommand(program: Command[], target: number, result: Counter) {

    if (program.length == 0) {
        result.value++
        return
    }


    const currComand = program.pop()
    if (currComand === undefined) throw ("Illegal")
    if (currComand.logic === 0) {
        if (currComand.type === "add") {
            const acc = target - currComand.value
            revreseCommand([...program], acc, result)
        } else if (currComand.type === "minus") {
            const acc = currComand.value - target
            revreseCommand([...program], acc, result)
        }
        else throw ("Illegal")
    } else {
        // Candidate 1: skipped instruction
        if (executeCommand(currComand, target) === target) {
            revreseCommand([...program], target, result);
        }

        // Candidate 2: reversed instruction
        let acc: number;

        if (currComand.type === "add") {
            acc = target - currComand.value;
        } else if (currComand.type === "minus") {
            acc = currComand.value - target;
        } else {
            throw new Error("Illegal");
        }

        if (acc !== target && executeCommand(currComand, acc) === target) {
            revreseCommand([...program], acc, result);
        }
    }  
}




function parseInput(input: string): Command[] {
    const lines = input.split(/\r?\n/)
    const program: Command[] = []
    for (let line of lines) {
        program.push(parseCommand(line))
    }
    return program
}

function run(program: Command[], acc: number): number {
    let result = acc
    for (let c of program) {
        result = executeCommand(c, result)
    }
    return result
}

function executeCommand(command: Command, acc: number): number {
    if (command.logic === -1) {
        if (acc >= command.logicValue) return acc
    }
    if (command.logic === 1) {
        if (acc <= command.logicValue) return acc
    }

    if (command.type === "add") {
        return acc + command.value
    }

    if (command.type === "minus") {
        return command.value - acc
    }

    throw ("Illegal")
}


function parseCommand(line: string): Command {

    const splitedAroundIf = line.split("if")
    const trimmedCommand = splitedAroundIf[0].substring(5).trim()

    // console.log(trimmedCommand)

    let value = 0
    let type = "bad"

    if (trimmedCommand.at(0) === "a") {
        type = "add"
        // console.log(trimmedCommand.substring(5).trim())
        value = parseInt(trimmedCommand.substring(5).trim())
    } else {
        type = "minus"
        // console.log(trimmedCommand.substring(0, trimmedCommand.length - 6))
        value = parseInt(trimmedCommand.substring(0, trimmedCommand.length - 6).trim())
    }


    if (splitedAroundIf.length > 1) {
        const trimmedIf = splitedAroundIf[1].trim()
        // console.log(trimmedIf)

        const ifType = trimmedIf.charAt(4)
        const ifVale = parseInt(trimmedIf.substring(5))
        if (ifType === "<") {
            return { type: type, value: value, logic: -1, logicValue: ifVale }
        }
        if (ifType === ">") {
            return { type: type, value: value, logic: 1, logicValue: ifVale }
        }
        throw ("Illegal")
    }


    return { type: type, value: value, logic: 0, logicValue: 0 }
}


