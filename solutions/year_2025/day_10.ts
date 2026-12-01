// -- DISCLAIMER -- //
// Solved by Antigravity (Gemini 4 Neon)

import { getInputForDay } from '../../helpers/getInputForDay';
import { showTheResult } from '../../helpers/showTheResult';

type Machine = {
  targetLightsMask: number;
  buttonMasks: number[];
  targetJoltages: number[];
};

// Converts an input line into:
// - targetLightsMask: bit i = 1 if light i should be on ('#')
// - buttonMasks: for each button, bit i = 1 if the button affects light/counter i
// - targetJoltages: target value for each numeric counter
const parseMachine = (line: string): Machine => {
  const diagramMatch = line.match(/\[([.#]+)\]/);
  if (!diagramMatch) {
    throw new Error(`Invalid light diagram: ${line}`);
  }

  // 1. Build the bitmask for the target light state
  const lightDiagram = diagramMatch[1];
  let targetLightsMask = 0;
  for (let lightIndex = 0; lightIndex < lightDiagram.length; lightIndex++) {
    if (lightDiagram[lightIndex] === '#') {
      targetLightsMask |= 1 << lightIndex;
    }
  }

  // 2. Build the bitmask for each button (...)
  const buttonMasks: number[] = [];
  for (const buttonMatch of line.matchAll(/\(([0-9,]+)\)/g)) {
    let buttonMask = 0;
    for (const indexText of buttonMatch[1].split(',')) {
      buttonMask |= 1 << Number(indexText);
    }
    buttonMasks.push(buttonMask);
  }

  // 3. Parse target joltage counters {...}
  const joltageMatch = line.match(/\{([0-9,]+)\}/);
  if (!joltageMatch) {
    throw new Error(`Invalid joltage requirements: ${line}`);
  }
  const targetJoltages = joltageMatch[1].split(',').map(Number);

  return { targetLightsMask, buttonMasks, targetJoltages };
};

// Tries all 2^N button combinations (0 or 1 press each)
// and returns the minimum number of presses to reach targetLightsMask
const findMinPressesForMachine = ({
  targetLightsMask,
  buttonMasks,
}: Machine): number => {
  const totalCombinations = 1 << buttonMasks.length; // 2^N
  let minPresses = Infinity;

  for (
    let combinationMask = 0;
    combinationMask < totalCombinations;
    combinationMask++
  ) {
    let currentLightsMask = 0; // all lights start off
    let pressesCount = 0;

    // Apply all active buttons in this combination
    for (let buttonIndex = 0; buttonIndex < buttonMasks.length; buttonIndex++) {
      const isButtonPressed = (combinationMask & (1 << buttonIndex)) !== 0;
      if (!isButtonPressed) continue;

      currentLightsMask ^= buttonMasks[buttonIndex]; // toggle the button's lights
      pressesCount++;

      // Pruning: no need to continue if we already matched or exceeded the best result
      if (pressesCount >= minPresses) break;
    }

    if (currentLightsMask === targetLightsMask && pressesCount < minPresses) {
      minPresses = pressesCount;
    }
  }

  return minPresses;
};

// Represents pressing a subset of buttons at most once each:
// - presses: how many buttons are pressed in this subset
// - deltas: how much each counter is incremented by this subset
type ParityPattern = {
  presses: number;
  deltas: number[];
};

// Finds the minimum total button presses to reach targetJoltages (each press adds +1
// to its wired counters).
//
// Key idea (parity-halving):
// Any non-negative integer solution x can be uniquely split into its parity (odd/even)
// and halved remainder: x = p + 2 * x', where p in {0, 1}^N and x' >= 0.
// - Pressing the subset p once matches the odd/even parity of the remaining counters.
// - Subtracting p's counter increments leaves all remaining counters even (and >= 0).
// - Dividing the remaining counters by 2 yields a smaller subproblem for x',
//   whose cost is doubled: totalPresses = presses(p) + 2 * solve((remaining - deltas(p)) / 2).
const findMinPressesForJoltage = ({
  buttonMasks,
  targetJoltages,
}: Machine): number => {
  const numCounters = targetJoltages.length;
  const numButtons = buttonMasks.length;
  const totalCombinations = 1 << numButtons; // 2^N subsets for p in {0, 1}^N

  // 1. Precompute all 2^N single-press button subsets, grouped by the parity mask
  //    they produce on the counters. If two subsets produce identical counter deltas,
  //    only keep the one requiring fewer button presses.
  const patternsByParity = new Map<number, Map<string, ParityPattern>>();

  for (
    let combinationMask = 0;
    combinationMask < totalCombinations;
    combinationMask++
  ) {
    const deltas = new Array<number>(numCounters).fill(0);
    let parityMask = 0; // bit c = 1 if deltas[c] is odd
    let presses = 0;

    for (let buttonIndex = 0; buttonIndex < numButtons; buttonIndex++) {
      if ((combinationMask & (1 << buttonIndex)) === 0) continue;

      const buttonMask = buttonMasks[buttonIndex];
      parityMask ^= buttonMask; // toggling parity is equivalent to adding 1 mod 2
      presses++;

      // Accumulate exact counter increments for this button
      for (let counter = 0; counter < numCounters; counter++) {
        if ((buttonMask & (1 << counter)) !== 0) {
          deltas[counter]++;
        }
      }
    }

    let bucket = patternsByParity.get(parityMask);
    if (!bucket) {
      bucket = new Map();
      patternsByParity.set(parityMask, bucket);
    }

    // Deduplicate identical delta vectors within the same parity bucket
    const deltaKey = deltas.join(',');
    const existing = bucket.get(deltaKey);
    if (!existing || presses < existing.presses) {
      bucket.set(deltaKey, { presses, deltas });
    }
  }

  // Flatten each deduplicated bucket into a plain array for faster iteration during recursion
  const patternListsByParity = new Map<number, ParityPattern[]>();
  for (const [parityMask, bucket] of patternsByParity) {
    patternListsByParity.set(parityMask, [...bucket.values()]);
  }

  // Memoize minimum presses for each remaining counter state
  const memo = new Map<string, number>();

  // 2. Recursively solve by matching the current parity, subtracting deltas, and halving
  const solve = (remaining: number[]): number => {
    let allZero = true;
    let parityMask = 0;

    // Check base case (all counters reached 0) and build the required parity bitmask
    for (let counter = 0; counter < numCounters; counter++) {
      const value = remaining[counter];
      if (value !== 0) {
        allZero = false;
      }
      if ((value & 1) !== 0) {
        parityMask |= 1 << counter;
      }
    }

    if (allZero) return 0;

    const memoKey = remaining.join(',');
    const cached = memo.get(memoKey);
    if (cached !== undefined) return cached;

    // Only subsets with matching parity can make (remaining - deltas) even for every counter
    const patterns = patternListsByParity.get(parityMask);
    if (!patterns) {
      memo.set(memoKey, Infinity);
      return Infinity;
    }

    let best = Infinity;

    for (const { presses, deltas } of patterns) {
      const next = new Array<number>(numCounters);
      let valid = true;

      for (let counter = 0; counter < numCounters; counter++) {
        const diff = remaining[counter] - deltas[counter];
        // Cannot overshoot any counter (presses cannot be negative)
        if (diff < 0) {
          valid = false;
          break;
        }
        // diff is guaranteed even because deltas matches remaining's parity
        next[counter] = diff >> 1;
      }

      if (!valid) continue;

      const subPresses = solve(next);
      if (subPresses !== Infinity) {
        // Each press in the halved subproblem counts as 2 presses at the current level
        const total = presses + 2 * subPresses;
        if (total < best) {
          best = total;
        }
      }
    }

    memo.set(memoKey, best);
    return best;
  };

  return solve(targetJoltages);
};

(async () => {
  console.time('time');
  const lines = (await getInputForDay(__filename)).trim().split('\n');

  const machines = lines.map(parseMachine);
  const star1 = machines.reduce(
    (totalPresses, machine) => totalPresses + findMinPressesForMachine(machine),
    0,
  );
  const star2 = machines.reduce(
    (totalPresses, machine) => totalPresses + findMinPressesForJoltage(machine),
    0,
  );

  showTheResult({ star1, star2, path: __filename });
  console.timeEnd('time');
})();
