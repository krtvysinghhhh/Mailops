export class FastBoyerMooreSearch {
  static search(haystack: string, needle: string): number {
    if (!needle || !haystack || needle.length > haystack.length) return -1;
    const m = needle.length;
    const badChar: Record<string, number> = {};
    for (let i = 0; i < m - 1; i++) badChar[needle[i]] = m - 1 - i;
    let s = 0;
    while (s <= haystack.length - m) {
      let j = m - 1;
      while (j >= 0 && needle[j] === haystack[s + j]) j--;
      if (j < 0) return s;
      s += badChar[haystack[s + m - 1]] || m;
    }
    return -1;
  }
}
