/** Uppercase city tag for hero eyebrow (design mock). */
export const HERO_CITY: Record<string, string> = {
  australia: 'MELBOURNE',
  china: 'SHANGHAI',
  japan: 'SUZUKA',
  bahrain: 'SAKHIR',
  'saudi-arabia': 'JEDDAH',
  miami: 'MIAMI',
  'emilia-romagna': 'IMOLA',
  monaco: 'MONACO',
  canada: 'MONTREAL',
  'spain-barcelona': 'BARCELONA',
  austria: 'SPIELBERG',
  'great-britain': 'SILVERSTONE',
  belgium: 'SPA',
  hungary: 'BUDAPEST',
  netherlands: 'ZANDVOORT',
  'italy-monza': 'MONZA',
  madrid: 'MADRID',
  azerbaijan: 'BAKU',
  singapore: 'SINGAPORE',
  'usa-austin': 'AUSTIN',
  mexico: 'MEXICO CITY',
  brazil: 'SAO PAULO',
  'las-vegas': 'LAS VEGAS',
  'abu-dhabi': 'ABU DHABI'
};

export function heroCityForRace(raceId: string): string {
  return HERO_CITY[raceId] ?? 'PIT LANE';
}
