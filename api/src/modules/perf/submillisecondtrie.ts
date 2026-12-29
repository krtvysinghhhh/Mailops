export class SubMillisecondTrie {
  private children: Record<string, SubMillisecondTrie> = {};
  private suggestions: string[] = [];
  insert(word: string): void {
    let node: SubMillisecondTrie = this;
    const lower = word.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const char = lower[i];
      if (!node.children[char]) node.children[char] = new SubMillisecondTrie();
      node = node.children[char];
      if (node.suggestions.length < 5 && !node.suggestions.includes(word)) node.suggestions.push(word);
    }
  }
  search(prefix: string): string[] {
    let node: SubMillisecondTrie = this;
    const lower = prefix.toLowerCase();
    for (let i = 0; i < lower.length; i++) {
      const char = lower[i];
      if (!node.children[char]) return [];
      node = node.children[char];
    }
    return node.suggestions;
  }
}
