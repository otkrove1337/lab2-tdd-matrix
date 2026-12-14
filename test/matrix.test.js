import { expect } from 'chai';
import {
  add,
  subtract,
  multiplyByScalar,
  transpose,
  multiply,
  determinant,
  inverse,
} from '../src/matrix.js';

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

  describe('multiply()', () => {
    it('should multiply two 2x2 matrices', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      const b = [
        [5, 6],
        [7, 8],
      ];
      expect(multiply(a, b)).to.deep.equal([
        [19, 22],
        [43, 50],
      ]);
    });

    it('should multiply rectangular matrices (2x3 by 3x2 -> 2x2)', () => {
      const a = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      const b = [
        [7, 8],
        [9, 10],
        [11, 12],
      ];
      expect(multiply(a, b)).to.deep.equal([
        [58, 64],
        [139, 154],
      ]);
    });

    it('should return the same matrix when multiplied by identity matrix', () => {
      const a = [
        [2, -1],
        [0, 5],
      ];
      const identity = [
        [1, 0],
        [0, 1],
      ];
      expect(multiply(a, identity)).to.deep.equal(a);
    });

    it('should throw an error when dimensions are incompatible for multiplication', () => {
      const a = [
        [1, 2],
        [3, 4],
      ];
      const b = [[1, 2, 3]];
      expect(() => multiply(a, b)).to.throw(Error, /incompatible/i);
    });
  });

  describe('determinant()', () => {
    it('should calculate determinant of a 1x1 matrix', () => {
      expect(determinant([[7]])).to.equal(7);
    });

    it('should calculate determinant of a 2x2 matrix', () => {
      const a = [
        [4, 6],
        [3, 8],
      ];
      expect(determinant(a)).to.equal(14);
    });

    it('should calculate determinant of a 3x3 matrix', () => {
      const a = [
        [6, 1, 1],
        [4, -2, 5],
        [2, 8, 7],
      ];
      expect(determinant(a)).to.equal(-306);
    });

    it('should return 0 for a singular matrix', () => {
      const a = [
        [1, 2],
        [2, 4],
      ];
      expect(determinant(a)).to.equal(0);
    });

    it('should throw an error for a non-square matrix', () => {
      const a = [
        [1, 2, 3],
        [4, 5, 6],
      ];
      expect(() => determinant(a)).to.throw(Error, /square/i);
    });
  });

  describe('inverse()', () => {
    it('should calculate the inverse of a 1x1 matrix', () => {
      expect(inverse([[4]])).to.deep.equal([[0.25]]);
    });

    it('should calculate the inverse of a 2x2 matrix', () => {
      const a = [
        [4, 7],
        [2, 6],
      ];
      const inv = inverse(a);
      expect(inv[0][0]).to.be.closeTo(0.6, 1e-9);
      expect(inv[0][1]).to.be.closeTo(-0.7, 1e-9);
      expect(inv[1][0]).to.be.closeTo(-0.2, 1e-9);
      expect(inv[1][1]).to.be.closeTo(0.4, 1e-9);
    });

    it('should satisfy A * inverse(A) = I for a 3x3 matrix', () => {
      const a = [
        [1, 2, 3],
        [0, 1, 4],
        [5, 6, 0],
      ];
      const inv = inverse(a);
      const product = multiply(a, inv);
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
          expect(product[i][j]).to.be.closeTo(i === j ? 1 : 0, 1e-9);
        }
      }
    });

    it('should throw an error for a singular matrix (determinant is 0)', () => {
      const singular = [
        [1, 2],
        [2, 4],
      ];
      expect(() => inverse(singular)).to.throw(Error, /singular/i);
    });

    it('should throw an error for a non-square matrix', () => {
      expect(() => inverse([[1, 2, 3]])).to.throw(Error, /square/i);
    });
  });
});
