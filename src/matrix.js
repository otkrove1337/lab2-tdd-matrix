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

function applyElementWise(a, b, operation) {
  assertValidMatrix(a);
  assertValidMatrix(b);
  assertSameDimensions(a, b);
  return a.map((row, i) => row.map((val, j) => operation(val, b[i][j])));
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
  return matrix.map((row) => row.map((val) => {
    const product = val * scalar;
    return product === 0 ? 0 : product;
  }));
}

export function transpose(matrix) {
  assertValidMatrix(matrix);
  const rows = matrix.length;
  const cols = matrix[0].length;
  const result = [];
  for (let j = 0; j < cols; j++) {
    const row = [];
    for (let i = 0; i < rows; i++) {
      row.push(matrix[i][j]);
    }
    result.push(row);
  }
  return result;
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

  const result = [];
  for (let i = 0; i < rowsA; i++) {
    const row = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i][k] * b[k][j];
      }
      row.push(sum === 0 ? 0 : sum);
    }
    result.push(row);
  }
  return result;
}

export function determinant(matrix) {
  assertValidMatrix(matrix);
  const n = matrix.length;
  if (n !== matrix[0].length) {
    throw new Error('Matrix must be square');
  }
  if (n === 1) {
    return matrix[0][0];
  }
  if (n === 2) {
    return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  }
  let det = 0;
  for (let col = 0; col < n; col++) {
    const submatrix = matrix
      .slice(1)
      .map((row) => row.filter((_, j) => j !== col));
    const sign = col % 2 === 0 ? 1 : -1;
    det += sign * matrix[0][col] * determinant(submatrix);
  }
  return det === 0 ? 0 : det;
}
