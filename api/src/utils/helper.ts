export class Helpers {
  // Koordinatalarni formatlash
  static formatCoordinate(value: number, decimals: number = 3): string {
    return value.toFixed(decimals);
  }

  // Statistika hisoblash
  static calculateStatistics(points: Array<{ z: number; offset: number }>) {
    const zValues = points.map((p) => p.z);
    const offsets = points.map((p) => p.offset);

    return {
      minZ: Math.min(...zValues),
      maxZ: Math.max(...zValues),
      avgZ: zValues.reduce((a, b) => a + b, 0) / zValues.length,
      totalCut: Math.abs(
        offsets.filter((o) => o < 0).reduce((a, b) => a + b, 0)
      ),
      totalFill: offsets.filter((o) => o > 0).reduce((a, b) => a + b, 0),
    };
  }

  // Masofa hisoblash (2 nuqta orasida)
  static calculateDistance(
    x1: number,
    z1: number,
    x2: number,
    z2: number
  ): number {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(z2 - z1, 2));
  }

  // Umumiy hajmni hisoblash (trapezoid method)
  static calculateVolume(points: Array<{ x: number; offset: number }>): number {
    let volume = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].x - points[i].x;
      const avgOffset = (points[i].offset + points[i + 1].offset) / 2;
      volume += dx * avgOffset;
    }
    return Math.abs(volume);
  }

  // Nuqtalarni X bo'yicha saralash
  static sortPointsByX<T extends { x: number }>(points: T[]): T[] {
    return [...points].sort((a, b) => a.x - b.x);
  }
}
