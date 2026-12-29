export class Utf7Codec {
  static encode(str: string): string { return str.replace(/&/g, '&-'); }
  static decode(str: string): string { return str.replace(/&- /g, '&'); }
}
