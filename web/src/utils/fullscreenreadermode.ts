export class FullscreenReaderMode {
  static toggleFullscreen(elem: HTMLElement): void {
    if (document.fullscreenElement) document.exitFullscreen();
    else elem.requestFullscreen();
  }
}
