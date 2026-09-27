export class InternationalHeadersCodec {
  static encodeHeader(str: string): string {
    if (/^[\x00-\x7F]*$/.test(str)) return str;
    return `=?UTF-8?B?${btoa(unescape(encodeURIComponent(str)))}?=`;
  }
}
