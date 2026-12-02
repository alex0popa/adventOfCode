// greatest common divisor (GCD)
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

/**
 * Computes the least common multiple (LCM) of a non-empty array of integers.
 * Useful in AoC modular-arithmetic puzzles to keep values bounded modulo the LCM of all divisors.
 */
export const getLcm = (numbers: number[]): number => {
  let result = numbers[0];

  for (let i = 1; i < numbers.length; i++) {
    result = (result * numbers[i]) / gcd(result, numbers[i]);
  }

  return result;
};

/** Returns the sum of a non-empty array of numbers (throws `TypeError` on an empty array). */
export const sumArray = (arr: number[]) => arr.reduce((a, b) => a + b);

/**
 * Generates all permutations of the input array.
 * Each permutation contains all numbers in the array exactly once.
 * @param arr - The input array of numbers.
 * @returns An array containing all permutations of the input array.
 */
export const generatePermutations = (arr: number[]): number[][] => {
  const result: number[][] = [];

  const permute = (current: number[], remaining: number[]) => {
    if (remaining.length === 0) {
      result.push([...current]);
      return;
    }

    for (let i = 0; i < remaining.length; i++) {
      const next = remaining[i];
      const newRemaining = remaining.slice(0, i).concat(remaining.slice(i + 1));
      permute([...current, next], newRemaining);
    }
  };

  permute([], arr);
  return result;
};
