import raw from './world-map.json';

/** Country outlines from Natural Earth (public domain), simplified: [name, centre, rings in tenths of a degree]. */
export interface Country { name: string; centre: [number, number]; rings: [number, number][][] }

export const countries: Country[] = (raw as unknown as [string, [number, number], number[][]][]).map(([name, centre, rings]) => ({
  name,
  centre,
  rings: rings.map((flat) => Array.from({ length: flat.length / 2 }, (_, i): [number, number] => [flat[i * 2] / 10, flat[i * 2 + 1] / 10])),
}));

export type Region = 'europe' | 'asia' | 'africa';

/** Countries on the map. To add one, write its name as in world-map.json and its region. */
export const visited: Record<string, Region> = {
  Albania: 'europe', Austria: 'europe', Belarus: 'europe', Belgium: 'europe', Bulgaria: 'europe',
  Croatia: 'europe', Czechia: 'europe', Denmark: 'europe', France: 'europe', Georgia: 'europe',
  Germany: 'europe', Greece: 'europe', Hungary: 'europe', Iceland: 'europe', Italy: 'europe', Latvia: 'europe',
  Lithuania: 'europe', Luxembourg: 'europe', Malta: 'europe', Netherlands: 'europe', Norway: 'europe',
  Poland: 'europe', Portugal: 'europe', Romania: 'europe', Russia: 'europe', 'San Marino': 'europe',
  Slovakia: 'europe', Spain: 'europe', Sweden: 'europe', Turkey: 'europe', Ukraine: 'europe',
  'United Kingdom': 'europe', Vatican: 'europe',
  Australia: 'asia', Cambodia: 'asia', China: 'asia', 'Hong Kong': 'asia', Japan: 'asia', Malaysia: 'asia',
  Singapore: 'asia', 'Sri Lanka': 'asia', Taiwan: 'asia', 'United Arab Emirates': 'asia', Vietnam: 'asia',
  Egypt: 'africa', Tanzania: 'africa',
};

/** Said on arrival instead of the usual line. */
export const notes: Record<string, string> = {
  Belarus: 'This is where I am from.',
  Poland: 'This is home now.',
};

/** Where the pin goes when the middle of the country is a bad spot for it. */
const pins: Record<string, [number, number]> = { Russia: [37.6, 55.8], Norway: [9, 61], 'United Kingdom': [-1.5, 52.6] };
export const pinOf = (c: Country) => pins[c.name] ?? c.centre;

/** Web map projection, in degrees, y pointing down. */
export const project = ([lon, lat]: [number, number]): [number, number] => [
  lon,
  (-Math.log(Math.tan(Math.PI / 4 + (Math.min(Math.max(lat, -80), 82) * Math.PI) / 360)) * 180) / Math.PI,
];
