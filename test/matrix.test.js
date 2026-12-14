import { expect } from 'chai';
import { add, subtract } from '../src/matrix.js';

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

  describe('subtract()', () => {
    it('should subtract two 2x2 matrices', () => {
      const a = [
        [5, 6],
        [7, 8],
      ];
      const b = [
        [1, 2],
        [3, 4],
      ];
      expect(subtract(a, b)).to.deep.equal([
        [4, 4],
        [4, 4],
      ]);
    });

    it('should subtract rectangular matrices producing negative values', () => {
      const a = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      const b = [
        [3, 2, 1],
        [6, 5, 4],
      ];
      expect(subtract(a, b)).to.deep.equal([
        [-2, 0, 2],
        [-2, 0, 2],
      ]);
    });

    it('should throw an error when matrix dimensions do not match', () => {
      expect(() => subtract([[1, 2]], [[1], [2]])).to.throw(Error, /dimensions/i);
    });

    it('should throw an error for invalid matrix input', () => {
      expect(() => subtract(null, [[1]])).to.throw(Error, /invalid matrix/i);
    });
  });
});
