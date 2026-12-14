import { expect } from 'chai';
import { add, subtract, multiplyByScalar, transpose } from '../src/matrix.js';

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

  describe('multiplyByScalar()', () => {
    it('should multiply every element by a positive scalar', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      expect(multiplyByScalar(a, 3)).to.deep.equal([
        [3, 6],
        [9, 12],
      ]);
    });

    it('should handle zero and negative scalars without -0', () => {
      const a = [
        [-1, 2],
        [0, -4],
      ];
      expect(multiplyByScalar(a, 0)).to.deep.equal([
        [0, 0],
        [0, 0],
      ]);
      expect(multiplyByScalar(a, -2)).to.deep.equal([
        [2, -4],
        [0, 8],
      ]);
    });

    it('should throw an error when scalar is not a valid number', () => {
      expect(() => multiplyByScalar([[1, 2]], '3')).to.throw(Error, /scalar/i);
      expect(() => multiplyByScalar([[1, 2]], NaN)).to.throw(Error, /scalar/i);
    });
  });

  describe('transpose()', () => {
    it('should transpose a square matrix', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      expect(transpose(a)).to.deep.equal([
        [1, 3],
        [2, 4],
      ]);
    });

    it('should transpose a rectangular matrix (2x3 -> 3x2)', () => {
      const a = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      expect(transpose(a)).to.deep.equal([
        [1, 4],
        [2, 5],
        [3, 6],
      ]);
    });

    it('should throw an error for invalid matrix input', () => {
      expect(() => transpose([])).to.throw(Error, /invalid matrix/i);
    });
  });
});
