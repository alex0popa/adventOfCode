import { getInputForDay } from '../../helpers/getInputForDay';
import { showTheResult } from '../../helpers/showTheResult';

const TREE = '#';

(async () => {
  console.time('time');
  const list = (await getInputForDay(__filename)).trim().split('\n');
  const trees: { row: number; col: number }[] = [];
  let star1 = 0;
  let star2 = 0;

  // Collect all tree ('#') coordinates in row-major order (top-to-bottom, left-to-right).
  // Because the input is sparse, iterating over tree pairs is much faster than scanning the full grid.
  for (let row = 0; row < list.length; row++) {
    for (let col = 0; col < list[row].length; col++) {
      if (list[row][col] === TREE) {
        trees.push({ row, col });
      }
    }
  }

  // Pair each tree A with every subsequent tree B to treat segment A -> B as one side of a candidate square.
  // Row-major ordering guarantees rowB >= rowA (i.e. deltaRow >= 0) for all j > i.
  for (let i = 0; i < trees.length - 1; ++i) {
    for (let j = i + 1; j < trees.length; ++j) {
      const { row: rowA, col: colA } = trees[i];
      const { row: rowB, col: colB } = trees[j];
      const deltaCol = colB - colA;

      // Filtering to deltaCol > 0 (combined with deltaRow >= 0) selects exactly ONE canonical side
      // per square — the edge leaving the topmost vertex (leftmost on ties) clockwise —
      // so every square (axis-aligned or rotated) is counted once without needing to divide by 4.
      if (deltaCol > 0) {
        const deltaRow = rowB - rowA;

        // Rotate the edge vector (deltaRow, deltaCol) by 90° clockwise -> (deltaCol, -deltaRow)
        // (rows grow downward) to compute the two remaining corners of the square.
        const rowAA = rowA + deltaCol;
        const colAA = colA - deltaRow;
        const rowBB = rowB + deltaCol;
        const colBB = colB - deltaRow;

        // Optional chaining + JS string indexing safely return `undefined` for out-of-bounds or negative indices.
        if (list[rowAA]?.[colAA] === TREE && list[rowBB]?.[colBB] === TREE) {
          // A horizontal top edge (deltaRow === 0) means the square is grid-aligned (Part 1).
          if (deltaRow === 0) {
            star1++;
          }

          // Any valid orientation counts toward Part 2.
          ++star2;
        }
      }
    }
  }

  showTheResult({ star1, star2, path: __filename });
  console.timeEnd('time');
})();
