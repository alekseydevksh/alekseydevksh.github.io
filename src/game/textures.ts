import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';
import { ink, type InkId } from '@/content/ink';

function paint(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d')!);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function signTexture(text: string, background: string) {
  return paint(1024, 160, (c) => {
    c.fillStyle = background;
    c.fillRect(0, 0, 1024, 160);
    c.fillStyle = '#fffaf0';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 104px "Bricolage Grotesque Variable", sans-serif';
    c.fillText(text, 512, 88, 960);
  });
}

export function leopardTexture(repeatX: number, repeatY = repeatX) {
  const texture = paint(256, 256, (c) => {
    c.fillStyle = '#a8692c';
    c.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const x = (i * 97) % 256;
      const y = (i * 61 + ((i * i) % 23)) % 256;
      c.fillStyle = i % 4 ? '#24120a' : '#5e2f13';
      c.beginPath();
      c.ellipse(x, y, 11 + (i % 4) * 3, 7 + (i % 3) * 3, i, 0, Math.PI * 2);
      c.fill();
    }
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  return texture;
}

/** One drawing per forearm. The studio adds the colour. */
export function tattooTexture(skin: string, id: InkId, coloured: boolean) {
  return paint(128, 224, (c) => {
    c.fillStyle = skin;
    c.fillRect(0, 0, 128, 224);
    c.translate(4, 34);
    c.scale(1.2, 1.5);
    drawInk(c, id, coloured);
  });
}

export function inkSignTexture(id: InkId, background: string) {
  return paint(256, 256, (c) => {
    c.fillStyle = background;
    c.fillRect(0, 0, 256, 256);
    c.translate(33, 33);
    c.scale(1.9, 1.9);
    drawInk(c, id, false, '#fffaf0');
  });
}

function drawInk(c: CanvasRenderingContext2D, id: InkId, coloured: boolean, line = '#1c272e') {
  const { fill, body, tongue, colour, tilt } = ink[id];
  c.translate(50, 50);
  c.rotate((tilt * Math.PI) / 180);
  c.translate(-50, -50);
  const tint = coloured ? colour : line;
  const stroke = (d: string, style: string, width: number) => {
    c.strokeStyle = style;
    c.lineWidth = width;
    c.stroke(new Path2D(d));
  };
  c.lineCap = c.lineJoin = 'round';
  if (body) {
    stroke(tongue, coloured ? '#c5323a' : line, 3.5);
    stroke(body, line, 13);
    stroke(body, tint, 7);
  }
  c.fillStyle = tint;
  c.fill(new Path2D(fill));
  stroke(fill, line, 3);
}

/** The screen of the big phone on the pension roof. */
export function phoneTexture(headline: string, colour: string) {
  return paint(256, 448, (c) => {
    c.fillStyle = '#fffaf0';
    c.fillRect(0, 0, 256, 448);
    c.fillStyle = colour;
    c.fillRect(0, 0, 256, 76);
    c.fillRect(24, 360, 208, 56);
    c.fillStyle = '#22272f';
    c.font = '800 40px "Bricolage Grotesque Variable", sans-serif';
    let line = '';
    let y = 138;
    for (const word of headline.split(' ')) {
      const longer = line ? `${line} ${word}` : word;
      if (line && c.measureText(longer).width > 208) {
        c.fillText(line, 24, y, 208);
        line = word;
        y += 46;
      } else line = longer;
    }
    c.fillText(line, 24, y, 208);
  });
}

/** A speech bubble that is as wide as its text. */
export function bubbleTexture(text: string) {
  const canvas = document.createElement('canvas');
  const c = canvas.getContext('2d')!;
  const font = '700 44px "Bricolage Grotesque Variable", sans-serif';
  c.font = font;
  canvas.width = Math.ceil(c.measureText(text).width) + 72;
  canvas.height = 128;
  c.font = font;
  c.lineWidth = 7;
  c.lineJoin = 'round';
  c.strokeStyle = '#22272f';
  c.fillStyle = '#fffaf0';
  const w = canvas.width;
  c.beginPath();
  c.roundRect(5, 5, w - 10, 88, 22);
  c.fill();
  c.stroke();
  c.beginPath();
  c.moveTo(w / 2 - 17, 90);
  c.lineTo(w / 2, 121);
  c.lineTo(w / 2 + 17, 90);
  c.fill();
  c.stroke();
  c.fillRect(w / 2 - 16, 80, 32, 12);
  c.fillStyle = '#22272f';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, w / 2, 52);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return { texture, ratio: w / canvas.height };
}
