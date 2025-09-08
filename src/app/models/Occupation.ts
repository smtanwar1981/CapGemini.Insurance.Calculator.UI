export interface Occupation {
  text: string;
  value: 'Professional' | 'White Collar' | 'Light Manual' | 'Heavy Manual';
}

export const OCCUPATIONS: Occupation[] = [
  { text: 'Cleaner', value: 'Light Manual' },
  { text: 'Doctor', value: 'Professional' },
  { text: 'Author', value: 'White Collar' },
  { text: 'Farmer', value: 'Heavy Manual' },
  { text: 'Mechanic', value: 'Heavy Manual' },
  { text: 'Florist', value: 'Light Manual' },
  { text: 'Other', value: 'Heavy Manual' },
];