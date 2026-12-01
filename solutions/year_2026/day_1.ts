import { getInputForDay } from '../../helpers/getInputForDay';
import { showTheResult } from '../../helpers/showTheResult';

(async () => {
  console.time('time');
  const input = (await getInputForDay(__filename)).trim().split('\n').map(Number);
  const counts = new Map<number, number>();
  for (const id of input) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }

  const [[a], [b], [c]] = [...counts.entries()]
    .sort(([, countA], [, countB]) => countB - countA);

  const star1 = a * b * c;

  const [[d], [e], [f]] = [...counts.entries()]
    .sort(([, countA], [, countB]) => countA - countB);

  const star2 = d * e * f;

  showTheResult({ star1, star2, path: __filename });
  console.timeEnd('time');
})();
