import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const input = readFileSync(
    join(import.meta.dirname, 'input.txt'),
    'utf8'
).trimEnd().split(/\r?\n/);;
const map= new Map<number,number>();

for(const line of input){
    const value = Number(line);
    let result = map.get(value)
    
    if(result === undefined){
        map.set(value,1);
    }else{
        map.set(value,result+1)
    }
}

 console.log(map)

 const sorted = [...map.entries()]
    .sort((a, b) => a[1] - b[1]);

 console.log(sorted[0][0]*sorted[1][0]*sorted[2][0])   