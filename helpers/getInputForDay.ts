import fs from 'fs';

/** Async helper (returns `Promise<string>`, must be `await`ed) that reads `inputs/year_<Y>/day_<D>.in` for a solution's `__filename` (must run from repo root). */
export const getInputForDay = async (path: string) => {
  const PATH = `inputs${path.split('solutions')[1].replace('.ts', '.in')}`;

  return fs.readFileSync(PATH, 'utf-8');
};
