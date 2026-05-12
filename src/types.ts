export type Continent =
  | 'Europe'
  | 'Asia'
  | 'North America'
  | 'South America'
  | 'Middle East'
  | 'Oceania';

export type WeekendType = 'Standard' | 'Sprint';

export interface Race {
  id: string;
  round: number;
  grandPrix: string;
  circuit: string;
  country: string;
  countryFlag: string;
  continent: Continent;
  dateStart: string;
  dateEnd: string;
  startDateTime: string;
  laps: number;
  circuitLengthKm: number;
  weekendType: WeekendType;
  isNewCircuit: boolean;
  description: string;
}

export interface WatchedEntry {
  id: string;
  watchedAt: string;
}
