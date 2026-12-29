export class EisenhowerPrioritizer {
  static classify(isUrgent: boolean, isImportant: boolean): 'DO' | 'SCHEDULE' | 'DELEGATE' | 'ELIMINATE' {
    if (isUrgent && isImportant) return 'DO';
    if (!isUrgent && isImportant) return 'SCHEDULE';
    if (isUrgent && !isImportant) return 'DELEGATE';
    return 'ELIMINATE';
  }
}
