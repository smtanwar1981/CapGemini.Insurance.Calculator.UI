export interface Occupation {
  label: string;
  category: 'Professional' | 'White Collar' | 'Light Manual' | 'Heavy Manual';
}

export const OCCUPATIONS: Occupation[] = [
  { label: 'Cleaner', category: 'Light Manual' },
  { label: 'Doctor', category: 'Professional' },
  { label: 'Author', category: 'White Collar' },
  { label: 'Farmer', category: 'Heavy Manual' },
  { label: 'Mechanic', category: 'Heavy Manual' },
  { label: 'Florist', category: 'Light Manual' },
  { label: 'Other', category: 'Heavy Manual' },
];