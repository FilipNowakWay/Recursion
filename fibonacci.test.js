import { fibs, fibsRec } from "./fibonacci.js";

describe.skip("Testing fibonacci iteration", () => {
  test("Input 0", () => expect(fibs(0)).toEqual([]));
  test("Input 1", () => expect(fibs(1)).toEqual([0]));
  test("Input 2", () => expect(fibs(2)).toEqual([0, 1]));
  test("Input 8", () => expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]));
});
describe("Testing fibonacci recursively", () => {
  test("Input 0", () => expect(fibsRec(0)).toEqual([]));
  test("Input 1", () => expect(fibsRec(1)).toEqual([0]));
  test.skip("Input 2", () => expect(fibsRec(2)).toEqual([0, 1]));
  test.skip("Input 8", () =>
    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]));
});
