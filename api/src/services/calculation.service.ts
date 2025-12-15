export class CalculationService {
  // Interpolatsiya (nuqtalar orasidagi balandlikni topish)
  static interpolate(
    x: number,
    x1: number,
    z1: number,
    x2: number,
    z2: number
  ): number {
    return z1 + ((x - x1) * (z2 - z1)) / (x2 - x1);
  }

  // Yerning egriligini hisobga olish (katta masofalar uchun)
  static applyEarthCurvature(distance: number, height: number): number {
    const R = 6371000; // Yer radiusi (m)
    const correction = (distance * distance) / (2 * R);
    return height - correction;
  }

  // Refraktsiya korreksiyasi
  static applyRefraction(distance: number, k: number = 0.13): number {
    const R = 6371000;
    return (k * distance * distance) / (2 * R);
  }

  // Profil uzunligini hisoblash
  static calculateProfileLength(
    points: Array<{ x: number; z: number }>
  ): number {
    let length = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].x - points[i].x;
      const dz = points[i + 1].z - points[i].z;
      length += Math.sqrt(dx * dx + dz * dz);
    }
    return length;
  }

  // Nishablikni hisoblash (%)
  static calculateGrade(
    x1: number,
    z1: number,
    x2: number,
    z2: number
  ): number {
    const rise = z2 - z1;
    const run = x2 - x1;
    return (rise / run) * 100;
  }

  // Ko'ndalang profil yaratish
  static generateCrossSection(
    centerPoint: { x: number; z: number },
    leftPoints: Array<{ offset: number; z: number }>,
    rightPoints: Array<{ offset: number; z: number }>
  ) {
    return {
      center: centerPoint,
      left: leftPoints.sort((a, b) => a.offset - b.offset),
      right: rightPoints.sort((a, b) => a.offset - b.offset),
    };
  }

  // Hajmni hisoblash (prizmoid formula)
  static calculateVolumeByPrismoid(
    area1: number,
    area2: number,
    areaMiddle: number,
    length: number
  ): number {
    return (length / 6) * (area1 + 4 * areaMiddle + area2);
  }
}
