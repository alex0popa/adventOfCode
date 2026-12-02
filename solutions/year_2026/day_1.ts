import { getInputForDay } from '../../helpers/getInputForDay';
import { showTheResult } from '../../helpers/showTheResult';

(async () => {
  console.time('time');
  const sortedByCounts = Array.from(
    (await getInputForDay(__filename))
      .trim()
      .split('\n')
      .reduce(
        (map, id) => map.set(id, (map.get(id) ?? 0) + 1),
        new Map<string, number>(),
      )
      .entries(),
  )
    .sort(([, countA], [, countB]) => countB - countA)
    .map(([id]) => +id);

  const star1 = sortedByCounts.slice(0, 3).reduce((a, b) => a * b);
  const star2 = sortedByCounts.slice(-3).reduce((a, b) => a * b);

  showTheResult({ star1, star2, path: __filename });
  console.timeEnd('time');
})();
