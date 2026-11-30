export interface ForkOption {
  id: string;
  label: string;
  note: string;
  freq: number;
  prongHeight: number;
}

export const FORK_OPTIONS: ForkOption[] = [
  { id: 'C', label: 'Đô (C) – 262 Hz', note: 'Đô (C)', freq: 262, prongHeight: 2.35 },
  { id: 'D', label: 'Rê (D) – 294 Hz', note: 'Rê (D)', freq: 294, prongHeight: 2.2 },
  { id: 'E', label: 'Mi (E) – 330 Hz', note: 'Mi (E)', freq: 330, prongHeight: 2.08 },
  { id: 'F', label: 'Pha (F) – 349 Hz', note: 'Pha (F)', freq: 349, prongHeight: 2.0 },
  { id: 'G', label: 'Son (G) – 392 Hz', note: 'Son (G)', freq: 392, prongHeight: 1.88 },
  { id: 'A', label: 'La (A) – 440 Hz', note: 'La (A)', freq: 440, prongHeight: 1.75 },
  { id: 'B', label: 'Si (B) – 494 Hz', note: 'Si (B)', freq: 494, prongHeight: 1.62 },
];

