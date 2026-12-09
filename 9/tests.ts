import { test,beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { canPutDash,} from './9.ts';





test('testRev=1', () => {
    const matrix = []

    const row0 = ["F", ".", "7"]
    const row1 = [".", "#", "."]


    matrix.push(row0)
    matrix.push(row1)

    console.table(matrix)
    console.log(canPutDash(1,0,matrix))

});