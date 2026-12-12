/**
 * Profil fotoğrafı düzenlemesinin saf hesaplamaları (kırpma, döndürme).
 * Native görüntü işlemeden ayrı tutulur ki birim testlenebilsin.
 */

/** Desteklenen kırpma oranları. */
export type PhotoAspect = '1:1' | '4:5';

/** Oranların genişlik/yükseklik değeri. */
export const ASPECT_RATIOS: Readonly<Record<PhotoAspect, number>> = { '1:1': 1, '4:5': 4 / 5 };

/** 90° katları olarak döndürme. */
export type Rotation = 0 | 90 | 180 | 270;

/** Kırpma dikdörtgeni (piksel). */
export interface CropRect {
  readonly originX: number;
  readonly originY: number;
  readonly width: number;
  readonly height: number;
}

/** Bir sonraki saat yönü 90° döndürmeyi döndürür. */
export function nextRotation(rotation: Rotation): Rotation {
  return ((rotation + 90) % 360) as Rotation;
}

/** Döndürme sonrası görüntü boyutları; 90° ve 270°'de genişlik ve yükseklik yer değiştirir. */
export function rotatedSize(width: number, height: number, rotation: Rotation): { width: number; height: number } {
  return rotation === 90 || rotation === 270 ? { width: height, height: width } : { width, height };
}

/**
 * Görüntünün ortasından, verilen orana uyan en büyük dikdörtgeni hesaplar.
 * Değerler tamsayıya yuvarlanır; native kırpma kesirli pikselleri kabul etmiyor.
 */
export function computeCenteredCrop(width: number, height: number, aspect: PhotoAspect): CropRect {
  const ratio = ASPECT_RATIOS[aspect];
  let cropWidth = width;
  let cropHeight = Math.round(width / ratio);
  if (cropHeight > height) {
    cropHeight = height;
    cropWidth = Math.round(height * ratio);
  }
  return {
    originX: Math.floor((width - cropWidth) / 2),
    originY: Math.floor((height - cropHeight) / 2),
    width: cropWidth,
    height: cropHeight,
  };
}
