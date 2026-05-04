export type SortKey = 'dateDesc' | 'dateAsc' | 'titleAsc' | 'titleDesc';

export const SORT_ENUM: { name: string; value: SortKey }[] = [
  { name: 'Дата от свежей', value: 'dateDesc' },
  { name: 'Дата от ранней', value: 'dateAsc' },
  { name: 'А-Я', value: 'titleAsc' },
  { name: 'Я-А', value: 'titleDesc' },
];
