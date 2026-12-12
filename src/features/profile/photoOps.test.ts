import { computeCenteredCrop, nextRotation, rotatedSize } from './photoOps';

describe('computeCenteredCrop', () => {
  it('yatay görüntüden ortalanmış kare kırpar', () => {
    expect(computeCenteredCrop(4000, 3000, '1:1')).toEqual({ originX: 500, originY: 0, width: 3000, height: 3000 });
  });
  it('dikey görüntüden ortalanmış 4:5 kırpar', () => {
    expect(computeCenteredCrop(3000, 4000, '4:5')).toEqual({ originX: 0, originY: 125, width: 3000, height: 3750 });
  });
  it('yatay görüntüde 4:5 için yüksekliği sınır alır', () => {
    expect(computeCenteredCrop(4000, 3000, '4:5')).toEqual({ originX: 800, originY: 0, width: 2400, height: 3000 });
  });
  it('sonuç her zaman görüntü sınırları içinde kalır', () => {
    for (const [w, h] of [[101, 99], [1, 1], [1080, 1920], [333, 777]] as const) {
      for (const aspect of ['1:1', '4:5'] as const) {
        const c = computeCenteredCrop(w, h, aspect);
        expect(c.originX + c.width).toBeLessThanOrEqual(w);
        expect(c.originY + c.height).toBeLessThanOrEqual(h);
      }
    }
  });
});

describe('döndürme', () => {
  it('90° adımlarla döner ve 360°de başa sarar', () => {
    expect(nextRotation(0)).toBe(90);
    expect(nextRotation(270)).toBe(0);
  });
  it('90° ve 270°de boyutlar yer değiştirir', () => {
    expect(rotatedSize(400, 300, 90)).toEqual({ width: 300, height: 400 });
    expect(rotatedSize(400, 300, 180)).toEqual({ width: 400, height: 300 });
  });
});
