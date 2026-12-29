export class ArcSealBuilder {
  static buildSealHeader(instance: number, dkimResult: string): string {
    return `ARC-Seal: i=${instance}; a=rsa-sha256; d=mailops.me; cv=${instance === 1 ? 'none' : 'pass'}; b=${dkimResult}`;
  }
}
