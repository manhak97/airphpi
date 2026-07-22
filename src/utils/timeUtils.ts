export function parseDurationMinutes(masaStr: string): number {
  if (!masaStr) return 60;
  const parts = masaStr.split("-").map(p => p.trim());
  if (parts.length < 2) return 60;

  const parseTime = (tStr: string) => {
    const match = tStr.match(/(\d{1,2})[:.](\d{2})/);
    if (!match) return null;
    const h = parseInt(match[1], 10);
    const m = parseInt(match[2], 10);
    return h * 60 + m;
  };

  const start = parseTime(parts[0]);
  const end = parseTime(parts[1]);
  if (start === null || end === null || end <= start) {
    return 60;
  }

  const diff = end - start;
  if (diff <= 0 || diff > 360) return 60;
  return diff;
}

export interface TimeBreakdown {
  set_induksi: number;
  langkah_1: number;
  langkah_2: number;
  langkah_3: number;
  penutup: number;
  totalMinutes: number;
}

export function getTimeBreakdown(masaStr: string): TimeBreakdown {
  const total = parseDurationMinutes(masaStr);

  if (total <= 30) {
    return {
      set_induksi: 5,
      langkah_1: 10,
      langkah_2: 10,
      langkah_3: 0,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 45) {
    return {
      set_induksi: 5,
      langkah_1: 15,
      langkah_2: 15,
      langkah_3: 5,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 60) {
    return {
      set_induksi: 5,
      langkah_1: 15,
      langkah_2: 20,
      langkah_3: 15,
      penutup: 5,
      totalMinutes: total
    };
  } else if (total <= 90) {
    return {
      set_induksi: 10,
      langkah_1: 25,
      langkah_2: 30,
      langkah_3: 15,
      penutup: 10,
      totalMinutes: total
    };
  } else if (total <= 120) {
    return {
      set_induksi: 10,
      langkah_1: 35,
      langkah_2: 40,
      langkah_3: 25,
      penutup: 10,
      totalMinutes: total
    };
  } else {
    const induksi = 10;
    const penutup = 10;
    const rem = Math.max(0, total - induksi - penutup);
    const l1 = Math.round(rem * 0.35);
    const l2 = Math.round(rem * 0.40);
    const l3 = rem - l1 - l2;
    return {
      set_induksi: induksi,
      langkah_1: l1,
      langkah_2: l2,
      langkah_3: Math.max(0, l3),
      penutup: penutup,
      totalMinutes: total
    };
  }
}
