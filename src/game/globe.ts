import { CanvasTexture, SRGBColorSpace } from 'three';
import { countries, visited } from '@/content/travel';

/** The world as a flat picture that wraps around a sphere. */
export function landTexture(stamped: string[]) {
  const canvas = document.createElement('canvas');
  canvas.width = 1440;
  canvas.height = 720;
  const c = canvas.getContext('2d')!;
  c.fillStyle = '#4f9fc4';
  c.fillRect(0, 0, 1440, 720);
  c.fillStyle = '#e9eff0'; // Antarctica
  c.fillRect(0, 648, 1440, 72);
  c.lineWidth = 1;
  c.strokeStyle = '#ffffff88';
  for (const country of countries) {
    c.fillStyle = stamped.includes(country.name) ? '#ffc93c' : country.name in visited ? '#e9824a' : '#a9c98a';
    for (const ring of country.rings) {
      // A country that crosses the 180th meridian continues on the other edge of the picture.
      for (const turn of ring.some(([lon]) => lon > 180) ? [180, -180] : [180]) {
        c.beginPath();
        ring.forEach(([lon, lat], i) => c[i ? 'lineTo' : 'moveTo']((lon + turn) * 4, (90 - lat) * 4));
        c.closePath();
        c.fill();
        c.stroke();
      }
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}
