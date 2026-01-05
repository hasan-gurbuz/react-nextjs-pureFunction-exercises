import { isValidSeriel, getTriangleRowSum, closestEnemy } from "@/utils/algorithms/logic";
import { describe, test } from "node:test";
import assert from "node:assert";

describe('pure function test', () => {
    test('number correction for isValidSeriel', () => {
        // expect(...).toBe(...) yerine assert.strictEqual kullanıyoruz
        assert.strictEqual(isValidSeriel("224.223.225"), true);
        assert.strictEqual(isValidSeriel("223.224.222"), false);
    });
    test('getTriangleRowSum', () =>{
        assert.strictEqual(getTriangleRowSum(1), 2);
        assert.strictEqual(getTriangleRowSum(2), 4);
    });
    test('closest enemy control', () =>{
        const enemy = [0,3,0,1,0,2];
        assert.strictEqual(closestEnemy(enemy), 2);
        const noEnemy = [0, 0, 1, 0, 0];
        assert.strictEqual (closestEnemy(noEnemy),0);
    });
});