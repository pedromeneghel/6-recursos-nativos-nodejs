import { test, describe } from 'node:test';
import assert from 'node:assert';
import sum from '../sum.js';

describe('Sum function', () => {
  test('adds 1 + 2 to equal 3', () => {
    assert.strictEqual(sum(1, 2), 3);
  });

  test('adds -1 + 1 to equal 0', () => {
    assert.strictEqual(sum(-1, 1), 0);
  });
});
