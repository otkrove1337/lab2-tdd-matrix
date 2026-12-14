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
