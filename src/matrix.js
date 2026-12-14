export function add(a, b) {
  if (!Array.isArray(a) || a.length === 0 || !Array.isArray(a[0]) || a[0].length === 0) {
    throw new Error('Invalid matrix');
  }
  const rowsA = a.length;
  const colsA = a[0].length;
  for (const row of a) {
    if (!Array.isArray(row) || row.length !== colsA || row.some((v) => typeof v !== 'number' || Number.isNaN(v))) {
      throw new Error('Invalid matrix');
    }
  }

  if (!Array.isArray(b) || b.length === 0 || !Array.isArray(b[0]) || b[0].length === 0) {
    throw new Error('Invalid matrix');
  }
  const rowsB = b.length;
  const colsB = b[0].length;
  for (const row of b) {
    if (!Array.isArray(row) || row.length !== colsB || row.some((v) => typeof v !== 'number' || Number.isNaN(v))) {
      throw new Error('Invalid matrix');
    }
  }

  if (rowsA !== rowsB || colsA !== colsB) {
    throw new Error('Matrix dimensions must match');
  }

  const result = [];
  for (let i = 0; i < rowsA; i++) {
    const row = [];
    for (let j = 0; j < colsA; j++) {
      row.push(a[i][j] + b[i][j]);
    }
    result.push(row);
  }
  return result;
}

export function subtract(a, b) {
  if (!Array.isArray(a) || a.length === 0 || !Array.isArray(a[0]) || a[0].length === 0) {
    throw new Error('Invalid matrix');
  }
  const rowsA = a.length;
  const colsA = a[0].length;
  for (const row of a) {
    if (!Array.isArray(row) || row.length !== colsA || row.some((v) => typeof v !== 'number' || Number.isNaN(v))) {
      throw new Error('Invalid matrix');
    }
  }

  if (!Array.isArray(b) || b.length === 0 || !Array.isArray(b[0]) || b[0].length === 0) {
    throw new Error('Invalid matrix');
  }
  const rowsB = b.length;
  const colsB = b[0].length;
  for (const row of b) {
    if (!Array.isArray(row) || row.length !== colsB || row.some((v) => typeof v !== 'number' || Number.isNaN(v))) {
      throw new Error('Invalid matrix');
    }
  }

  if (rowsA !== rowsB || colsA !== colsB) {
    throw new Error('Matrix dimensions must match');
  }

  const result = [];
  for (let i = 0; i < rowsA; i++) {
    const row = [];
    for (let j = 0; j < colsA; j++) {
      row.push(a[i][j] - b[i][j]);
    }
    result.push(row);
  }
  return result;
}
