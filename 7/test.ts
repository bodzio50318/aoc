import { test,beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { handleRev,type Command } from './7.ts';



test('testRev=1', () => {
    const knowsPoints = new Map<string, [number, number]>()

    knowsPoints.set("C",[1,2])
    knowsPoints.set("B",[2,4])
     const command: Command = {
        type: 'revBetween',
        values: ["C","B"], 
    }
    handleRev(knowsPoints,new Set<string>(),"A",command)
    console.log(knowsPoints.get('A'))
    assert.deepEqual(knowsPoints.get('A'), [0, 0]);
    
});



test('testRev=1', () => {
    const knowsPoints = new Map<string, [number, number]>()

    knowsPoints.set("C",[1,2])
    knowsPoints.set("A",[0,0])
     const command: Command = {
        type: 'revBetween',
        values: ["C","A"], 
    }
    handleRev(knowsPoints,new Set<string>(),"B",command)
    console.log(knowsPoints.get('B'))
    assert.deepEqual(knowsPoints.get('B'), [2, 4]);
    
});