export const isCapital = (char: string) => /[A-Z]/.test(char);

/** Can get uppercase or lowercase alphabet as array */
export const getAlphabet = (a: 'A' | 'a', A = a.charCodeAt(0)) =>
  [...Array(26)].map(() => String.fromCharCode(A++));

export const containsNumbers = (str: string) => /\d/.test(str);

/** Extracts all integers (including negative numbers) from a string. */
export const extractNumbers = (str: string) => {
  return (str.match(/-?\d+/g) ?? []).map(Number);
};

/** Extracts all contiguous ASCII letter sequences (`[a-zA-Z]+`) from a string. */
export const extractLetterGroups = (inputString: string): string[] => {
  return inputString.match(/[a-zA-Z]+/g) ?? [];
};
