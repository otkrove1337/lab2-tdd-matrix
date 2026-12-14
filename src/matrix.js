function assertValidMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0]) || matrix[0].length === 0) {
    throw new Error('Invalid matrix');
  }
  const cols = matrix[0].length;
  for (const row of matrix) {
    if (!Array.isArray(row) || row.length !== cols || row.some((v) => typeof v !== 'number' || Number.isNaN(v))) {
      throw new Error('Invalid matrix');
    }
  }
}

function assertSameDimensions(a, b) {
  if (a.length !== b.length || a[0].length !== b[0].length) {
    throw new Error('Matrix dimensions must match');
  }
}

function assertSquareMatrix(matrix) {
  assertValidMatrix(matrix);
  if (matrix.length !== matrix[0].length) {
    throw new Error('Matrix must be square');
  }
}

function normalizeZero(value) {
  return value === 0 ? 0 : value;
}

function getSubmatrix(matrix, skipRow, skipCol) {
  return matrix
    .filter((_, i) => i !== skipRow)
    .map((row) => row.filter((_, j) => j !== skipCol));
}

function applyElementWise(a, b, operation) {
  assertValidMatrix(a);
  assertValidMatrix(b);
  assertSameDimensions(a, b);
  return a.map((row, i) => row.map((val, j) => normalizeZero(operation(val, b[i][j]))));
}

export function add(a, b) {
  return applyElementWise(a, b, (x, y) => x + y);
}

export function subtract(a, b) {
  return applyElementWise(a, b, (x, y) => x - y);
}

export function multiplyByScalar(matrix, scalar) {
  assertValidMatrix(matrix);
  if (typeof scalar !== 'number' || Number.isNaN(scalar)) {
    throw new Error('Scalar must be a valid number');
  }
  return matrix.map((row) => row.map((val) => normalizeZero(val * scalar)));
}

export function transpose(matrix) {
  assertValidMatrix(matrix);
  const rows = matrix.length;
  const cols = matrix[0].length;
  return Array.from({ length: cols }, (_, j) =>
    Array.from({ length: rows }, (_, i) => matrix[i][j])
  );
}

export function multiply(a, b) {
  assertValidMatrix(a);
  assertValidMatrix(b);
  const rowsA = a.length;
  const colsA = a[0].length;
  const rowsB = b.length;
  const colsB = b[0].length;

  if (colsA !== rowsB) {
    throw new Error('Incompatible matrix dimensions for multiplication');
  }

  return Array.from({ length: rowsA }, (_, i) =>
    Array.from({ length: colsB }, (_, j) => {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i][k] * b[k][j];
      }
      return normalizeZero(sum);
    })
  );
}

export function determinant(matrix) {
  assertSquareMatrix(matrix);
  const n = matrix.length;
  if (n === 1) {
    return normalizeZero(matrix[0][0]);
  }
  if (n === 2) {
    return normalizeZero(matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0]);
  }
  let det = 0;
  for (let col = 0; col < n; col++) {
    const sign = col % 2 === 0 ? 1 : -1;
    det += sign * matrix[0][col] * determinant(getSubmatrix(matrix, 0, col));
  }
  return normalizeZero(det);
}

export function inverse(matrix) {
  assertSquareMatrix(matrix);
  const det = determinant(matrix);
  if (det === 0) {
    throw new Error('Matrix is singular and cannot be inverted');
  }
  const n = matrix.length;
  if (n === 1) {
    return [[normalizeZero(1 / matrix[0][0])]];
  }
  const cofactors = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => {
      const sign = (i + j) % 2 === 0 ? 1 : -1;
      return normalizeZero(sign * determinant(getSubmatrix(matrix, i, j)));
    })
  );
  const adjugate = transpose(cofactors);
  return multiplyByScalar(adjugate, 1 / det);
}
