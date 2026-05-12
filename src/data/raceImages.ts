import { races2026 } from './races';

/**
 * Formula 1 cars on track / static show cars — Wikimedia Commons (CC BY / CC BY-SA).
 * ~1280px thumbnails; see https://commons.wikimedia.org/ for author & license per file.
 */
const F1_CAR_IMAGES: string[] = [
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Lewis_Hamilton%27s_2014_Mercedes_W05_Hybrid_Formula_1_Car_%2852338795301%29.jpg/1280px-Lewis_Hamilton%27s_2014_Mercedes_W05_Hybrid_Formula_1_Car_%2852338795301%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Formula_One_Grand_Prix_Singapore_2013_-_Toro_Rosso%E2%80%93Ferrari_STR8_2.jpg/1280px-Formula_One_Grand_Prix_Singapore_2013_-_Toro_Rosso%E2%80%93Ferrari_STR8_2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/McLaren_MP4-26_Lewis_Hamilton_%2818986294358%29.jpg/1280px-McLaren_MP4-26_Lewis_Hamilton_%2818986294358%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/BMW_Formula_1_race_car.jpg/1280px-BMW_Formula_1_race_car.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Sauber_C30_Sergio_Perez_%2818076962515%29.jpg/1280px-Sauber_C30_Sergio_Perez_%2818076962515%29.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Sebastian_Vettel_2013_Malaysia_FP2.jpg/1280px-Sebastian_Vettel_2013_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Nico_Rosberg_2016_Malaysia_FP2.jpg/1280px-Nico_Rosberg_2016_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Mark_Webber_2013_Malaysia_FP2.jpg/1280px-Mark_Webber_2013_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Fernando_Alonso_2013_Malaysia_FP2.jpg/1280px-Fernando_Alonso_2013_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Sergio_P%C3%A8rez_2013_Malaysia_FP2.jpg/1280px-Sergio_P%C3%A8rez_2013_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Romain_Grosjean_2013_Malaysia_FP2.jpg/1280px-Romain_Grosjean_2013_Malaysia_FP2.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Nico_Hulkenberg_2013_Malaysia_FP2.jpg/1280px-Nico_Hulkenberg_2013_Malaysia_FP2.jpg'
];

/** Wide hero-style shot for home “technical intel” strip (Mercedes W05 show car). */
export const homeIntelF1Image = F1_CAR_IMAGES[0];

export const raceImages: Record<string, string> = Object.fromEntries(
  races2026.map((race, i) => [race.id, F1_CAR_IMAGES[i % F1_CAR_IMAGES.length]])
);

export function getRaceImage(raceId: string) {
  return raceImages[raceId] ?? F1_CAR_IMAGES[0];
}
