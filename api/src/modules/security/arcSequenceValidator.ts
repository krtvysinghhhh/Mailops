export class ArcSequenceValidator {
  static isSequenceValid(instances: number[]): boolean {
    if (instances.length === 0) return true;
    for (let i = 0; i < instances.length; i++) {
      if (instances[i] !== i + 1) return false;
    }
    return true;
  }
}
