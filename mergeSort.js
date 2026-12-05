export function mergeSort(arr) {
  if (arr.length <= 1) return [...arr];

  const store = [];

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  let i = 0;
  let j = 0;

  // Compare front elements while both halves still have items left
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      store.push(left[i]);
      i++;
    } else {
      store.push(right[j]);
      j++;
    }
  }

  // One half is now empty; attach whatever remains from the other half
  return [...store, ...left.slice(i), ...right.slice(j)];
}
