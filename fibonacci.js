export function fibs(n) {
  if (n === 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  let result = [0, 1];

  for (let i = 0; i < n - 2; i++) {
    let first = result[i];
    let second = result[i + 1];
    let sum = first + second;
    result.push(sum);
  }
  return result;
}

export function fibsRec(n) {}
