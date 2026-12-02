import { getInputForDay } from '../../helpers/getInputForDay';
import { showTheResult } from '../../helpers/showTheResult';

const COLORS = 'roygbv';
const N = COLORS.length;

(async () => {
  console.time('time');
  const program = (await getInputForDay(__filename)).trim();
  let star1 = 0;

  const getLastColorIndex = () => {
    for (let i = 1; i < N; ++i) {
      if (program.includes(COLORS[i])) return i;
    }

    return N;
  };

  for (let i = 0, currPos = 0; i < program.length; ++i) {
    const nextPos = COLORS.indexOf(program[i]);

    star1 += (nextPos - currPos + N) % N || N;

    currPos = nextPos;
  }

  const star2 = (program.length - 1) * N + getLastColorIndex();

  showTheResult({ star1, star2, path: __filename });
  console.timeEnd('time');
})();
