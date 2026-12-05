import { mergeSort } from "./mergeSort.js";

describe("mergeSort", () => {
  const testCases = [
    [[], []],
    [[1], [1]],
    [
      [2, 1],
      [1, 2],
    ],
    [
      [10, -2, 34, 0, 7],
      [-2, 0, 7, 10, 34],
    ],
    [
      [4, 2, 4, 1, 2, 4],
      [1, 2, 2, 4, 4, 4],
    ],
    [
      [-10, -3, -25, -1, -7],
      [-25, -10, -7, -3, -1],
    ],
  ];

  test.each(testCases)("sorts %j into %j", (input, expected) => {
    expect(mergeSort(input)).toEqual(expected);
  });
});
