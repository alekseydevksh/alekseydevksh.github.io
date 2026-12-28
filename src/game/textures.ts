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

export function signTexture(text: string, background: string, width = 1024, ink = '#fffaf0') {
  return paint(width, 160, (c) => {
    c.fillStyle = background;
    c.fillRect(0, 0, width, 160);
    c.fillStyle = ink;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = '800 104px "Bricolage Grotesque Variable", sans-serif';
    c.fillText(text, width / 2, 88, width - 64);
  });
}

/** The plate of a project. Two words go on two lines, so they stay large. */
export function plateTexture(text: string, background: string) {
  return paint(512, 160, (c) => {
    c.fillStyle = background;
    c.fillRect(0, 0, 512, 160);
    c.fillStyle = '#fffaf0';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    const words = text.split(' ');
    const lines = text.length > 9 && words.length > 1 ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [text];
    c.font = `800 ${lines.length > 1 ? 74 : 100}px "Bricolage Grotesque Variable", sans-serif`;
    lines.forEach((line, i) => c.fillText(line, 256, lines.length > 1 ? 47 + i * 70 : 86, 470));
  });
}

/** A number big enough to read from across the street, and what it counts. */
export function counterTexture(number: string, text: string, background: string) {
  return paint(544, 400, (c) => {
    c.fillStyle = background;
    c.fillRect(0, 0, 544, 400);
    c.fillStyle = '#fffaf0';
    c.textAlign = 'center';
    c.font = '800 236px "Bricolage Grotesque Variable", sans-serif';
    c.fillText(number, 272, 236, 500);
    c.font = '800 74px "Bricolage Grotesque Variable", sans-serif';
    c.fillText(text, 272, 340, 500);
  });
}

/** Brick walls for the works. One texture covers about two metres. */
export function brickTexture(wall: string, repeatX: number, repeatY: number) {
  const texture = paint(256, 256, (c) => {
    c.fillStyle = wall;
    c.fillRect(0, 0, 256, 256);
    c.fillStyle = 'rgb(88 34 18 / 0.45)';
    for (let row = 0; row < 8; row++) {
      for (let i = -1; i < 4; i++) {
        c.globalAlpha = 0.72 + ((row * 5 + i * 3) % 4) * 0.09;
        c.fillRect(i * 64 + (row % 2) * 32 + 3, row * 32 + 3, 58, 26);
      }
    }
  });
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.set(repeatX, repeatY);
  return texture;
}

/** A billboard: a large icon above the name of the industry. */
export function boardTexture(name: string, icon: string, colour: string) {
  return paint(384, 256, (c) => {
    c.fillStyle = colour;
    c.fillRect(0, 0, 384, 256);
    c.fillStyle = '#fffaf0';
    c.textAlign = 'center';
    c.font = '800 60px "Bricolage Grotesque Variable", sans-serif';
    c.fillText(name, 192, 224, 356);
    c.translate(120, 16);
    c.scale(6, 6);
    c.fill(new Path2D(icon), 'evenodd');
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

/** Fine-line forearm tattoos of a passer-by: a branch on one arm, a moon with a flower on the other. */
export function fineLineTexture(skin: string, side: 1 | -1) {
  return paint(128, 224, (c) => {
    c.fillStyle = skin;
    c.fillRect(0, 0, 128, 224);
    c.strokeStyle = c.fillStyle = '#1c272e';
    c.lineCap = 'round';
    c.lineWidth = 6;
    if (side === 1) {
      c.stroke(new Path2D('M58 206C74 150 50 100 68 26'));
      for (let i = 0; i < 6; i++) {
        const out = i % 2 ? 1 : -1;
        c.beginPath();
        c.ellipse(62 + out * 22, 50 + i * 26, 20, 8, out * -0.6, 0, Math.PI * 2);
        c.fill();
      }
      return;
    }
    c.fill(new Path2D('M78 26A34 34 0 1 0 78 90A27 27 0 1 1 78 26Z'));
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      c.beginPath();
      c.ellipse(64 + Math.cos(a) * 21, 152 + Math.sin(a) * 21, 16, 9, a, 0, Math.PI * 2);
      c.stroke();
    }
    c.beginPath();
    c.arc(64, 152, 8, 0, Math.PI * 2);
    c.fill();
  });
}

export function heartTexture() {
  return paint(256, 256, (c) => {
    const heart = new Path2D('M128 224C40 160 24 116 24 84C24 50 50 30 78 30C100 30 118 42 128 62C138 42 156 30 178 30C206 30 232 50 232 84C232 116 216 160 128 224Z');
    c.fillStyle = '#e8405f';
    c.fill(heart);
    c.lineWidth = 13;
    c.lineJoin = 'round';
    c.strokeStyle = '#22272f';
    c.stroke(heart);
    c.strokeStyle = '#fffaf0';
    c.lineWidth = 12;
    c.lineCap = 'round';
    c.stroke(new Path2D('M56 88C56 72 64 62 78 60'));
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
