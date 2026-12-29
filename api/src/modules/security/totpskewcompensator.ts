export class TotpSkewCompensator {
  static getValidSteps(currentStep: number): number[] {
    return [currentStep - 1, currentStep, currentStep + 1];
  }
}
