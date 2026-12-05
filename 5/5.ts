import { Hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

abstract class Command {
    value: number = 0;
    addValue: number = 0;
    constructor(value: number = 0, addValue: number = 0) {
        this.value = value;
        this.addValue = addValue;
    }

    abstract execute(input: number): number;
}

class Append extends Command {
    execute(input: number): number {
        if (input == 0) return this.value

        return input * 10 + this.value;
    }
}

class Octal extends Command {
    execute(input: number): number {
        const octal = (input).toString(8)
        return parseInt(octal)
    }
}

class Backspace extends Command {
    execute(input: number): number {
        return Math.trunc(input / 10);
    }
}

class Swap extends Command {
    execute(input: number): number {
        const stringNumber = input.toString();
        const updatedNumber = stringNumber.replaceAll(this.value.toString(), this.addValue.toString());
        return parseInt(updatedNumber);
    }
}


class Multiply extends Command {
    execute(input: number): number {
        return input * this.value;
    }
}

class Divide extends Command {
    execute(input: number): number {
        return Math.floor(input / this.value);
    }
}


let input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().split(" ")

let commands = new Array<Command>()

for (let command of input) {
    const parsedLine = command.substring(1, command.length - 1)
    if (parsedLine == "bksp") {
        commands.push(new Backspace())
    } else if (parsedLine == "oct") {
        commands.push(new Octal())
    } else if (parsedLine.includes("->")) {
        const commandIputs = parsedLine.split("->");
        commands.push(new Swap(parseInt(commandIputs[0]), parseInt(commandIputs[1])))
    } else if (parsedLine.includes("/")) {
        commands.push(new Divide(parseInt(parsedLine.substring(1))))
    }
    else if (parsedLine.includes("*")) {
        commands.push(new Multiply(parseInt(parsedLine.substring(1))))
    } else {
        commands.push(new Append(parseInt(parsedLine)))
    }
}





// const combinations: number[][] = []
// const n = commands.length;

// for (let i = 0; i < n; i++) {
//     combinations.push([i]);
//     for (let j = 0; j < n; j++) {
//         combinations.push([i, j]);
//         for (let k = 0; k < n; k++) {
//             combinations.push([i, j, k]);
//         }
//     }
// }


let totalResult = 0
let alredyAchivedResult: Set<Number> = new Set();

function execute(startCommand: Command, input: number) {


    let tempResult = startCommand.execute(input)

    if(tempResult>9999) return

    if (alredyAchivedResult.has(tempResult)) {
        return
    }
    else {
        // console.log("Adding: " + tempResult)
        totalResult += tempResult;
        alredyAchivedResult.add(tempResult);
    }

    for (let command of commands) {
        execute(command, tempResult)
    }

    return
}


execute(commands[0], totalResult)
console.log(totalResult)

// for (let combination of combinations) {
//     const tempResult=executeCombination(combination,commands)
//     if(!alredyAchivedResult.has(tempResult)){
//         // console.log("Adding: "+ tempResult)
//         totalResult+=tempResult;
//         alredyAchivedResult.add(tempResult);
//     }
// }

// console.log(totalResult)


// function executeCombination(combination: number[], commandList: Command[]): number {
//     let tempResult = 0;
//     for (let commandIndex of combination) {
//         const command = commandList.at(commandIndex);
//         if (command === undefined) {
//             throw ("Illegal state")
//         }
//         tempResult = command.execute(tempResult);
//     }
//     return tempResult
// }


