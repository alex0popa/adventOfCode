import { getInputForDay } from '../../helpers/getInputForDay';
import {
  countPathsBetween,
  countPathsBetweenWithRequiredVisits,
} from '../../helpers/graph';
import { showTheResult } from '../../helpers/showTheResult';

(async () => {
  console.time('time');
  const input = (await getInputForDay(__filename)).trim().split('\n');
  const tree = new Map<string, string[]>();

  for (const line of input) {
    const [parent, child] = line.split(': ');
    tree.set(parent, child.split(' '));
  }

  showTheResult({
    star1: countPathsBetween({ startId: 'you', endId: 'out', tree }),
    star2: countPathsBetweenWithRequiredVisits({
      startId: 'svr',
      endId: 'out',
      tree,
      requiredNodes: ['dac', 'fft'],
    }),
    path: __filename,
  });
  console.timeEnd('time');
})();
