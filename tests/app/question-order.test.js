import { describe, expect, it } from 'vitest';
import { nextQuestionNumber } from '../../client/src/pages/test/questionOrder.js';

describe('nextQuestionNumber', () => {
  it('goes to the next question', () => {
    expect(nextQuestionNumber(1, 8)).toBe(2);
    expect(nextQuestionNumber(3, 8)).toBe(4);
  });

  it('goes to the review after the last question', () => {
    expect(nextQuestionNumber(8, 8)).toBeNull();
  });
});
