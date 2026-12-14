import { expect } from 'chai';
import { add } from '../src/matrix.js';

describe('Matrix Operations Library', () => {
  describe('add()', () => {
    it('should add two 2x2 matrices', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      const b = [
        [5, 6],
        [7, 8],
      ];
      expect(add(a, b)).to.deep.equal([
        [6, 8],
        [10, 12],
      ]);
    });

    it('should add rectangular matrices with negative numbers', () => {
      const a = [
        [1, -2, 3],
        [-4, 5, -6],
      ];
      const b = [
        [-1, 2, 0],
        [4, -5, 10],
      ];
      expect(add(a, b)).to.deep.equal([
        [0, 0, 3],
        [0, 0, 4],
      ]);
    });

    it('should throw an error when matrix dimensions do not match', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      const b = [[1, 2, 3]];
      expect(() => add(a, b)).to.throw(Error, /dimensions/i);
    });

    it('should throw an error for invalid matrix input', () => {
      expect(() => add([], [[1]])).to.throw(Error, /invalid matrix/i);
      expect(() => add([[1, 2], [3]], [[1, 2], [3, 4]])).to.throw(Error, /invalid matrix/i);
      expect(() => add('not a matrix', [[1]])).to.throw(Error, /invalid matrix/i);
    });
  });
});
