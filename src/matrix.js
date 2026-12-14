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
