/**
 * Proje kurallarını kaynak kod üzerinde doğrulayan testler:
 * - Ekran, bileşen ve özellik kodunda sabit renk kodu yok (renkler yalnızca tema token'larından).
 * - Hiçbir yerde `any` tipi yok.
 */
import { readdirSync, readFileSync, statSync } from 'fs';
import { join, relative } from 'path';

const ROOT = join(__dirname, '..', '..');

/** Dizindeki .ts/.tsx dosyalarını özyinelemeli listeler. */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(name) ? [full] : [];
  });
}

const isTest = (file: string) => /\.test\.tsx?$/.test(file) || file.includes(`${join('src', 'test')}`);

describe('kod standartları', () => {
  it('ekran, bileşen ve özellik kodunda sabit hex renk yok', () => {
    const dirs = ['app', 'src/components', 'src/features'].map((d) => join(ROOT, d));
    const offenders = dirs
      .flatMap(sourceFiles)
      .filter((file) => !isTest(file))
      .filter((file) => /#[0-9a-fA-F]{3,8}\b/.test(readFileSync(file, 'utf8')))
      .map((file) => relative(ROOT, file));
    expect(offenders).toEqual([]);
  });

  it('kaynak kodda any tipi kullanılmıyor', () => {
    const files = [...sourceFiles(join(ROOT, 'app')), ...sourceFiles(join(ROOT, 'src'))];
    const offenders = files
      // Bu dosya aradığı deseni kendisi içerdiği için hariç tutulur.
      .filter((file) => file !== __filename)
      .filter((file) => /(:\s*any\b|\bas\s+any\b|<any>|any\[\])/.test(readFileSync(file, 'utf8')))
      .map((file) => relative(ROOT, file));
    expect(offenders).toEqual([]);
  });
});
