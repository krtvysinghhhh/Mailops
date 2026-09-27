export class MtaStsPolicyParser {
  static parse(policyText: string): { version: string; mode: string; mx: string[]; maxAge: number } {
    const lines = policyText.split('\n');
    let version = 'STSv1', mode = 'testing', maxAge = 86400;
    const mx: string[] = [];
    for (const line of lines) {
      const [k, v] = line.trim().split(': ');
      if (k === 'version') version = v;
      if (k === 'mode') mode = v;
      if (k === 'mx') mx.push(v);
      if (k === 'max_age') maxAge = parseInt(v, 10);
    }
    return { version, mode, mx, maxAge };
  }
}
