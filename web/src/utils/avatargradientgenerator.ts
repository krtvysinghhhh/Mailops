export class AvatarGradientGenerator {
  static getGradient(name: string): string {
    const colors = ['from-slate-700 to-zinc-600', 'from-indigo-900 to-slate-800', 'from-blue-900 to-zinc-700'];
    const idx = (name.charCodeAt(0) || 0) % colors.length;
    return colors[idx];
  }
}
