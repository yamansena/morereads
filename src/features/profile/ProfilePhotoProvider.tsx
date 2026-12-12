/**
 * Profil fotoğrafının yerel (oturum içi) durumu.
 *
 * Faz 3'e kadar yükleme olmadığından düzenlenmiş fotoğraf yalnızca burada tutulur ve profil
 * ekranındaki önizlemeyi besler. Orijinal görsel de saklanır ki tekrar düzenlemede kırpılmış
 * görselin yeniden kırpılmasıyla kalite kaybı yaşanmasın.
 */
import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import type { PhotoAspect, Rotation } from './photoOps';

/** Düzenlenmiş profil fotoğrafı. */
export interface ProfilePhoto {
  readonly originalUri: string;
  readonly originalWidth: number;
  readonly originalHeight: number;
  /** Kırpılmış ve döndürülmüş sonuç. */
  readonly editedUri: string;
  readonly aspect: PhotoAspect;
  readonly rotation: Rotation;
  /** -50…+50; önizlemede katman olarak uygulanır. */
  readonly brightness: number;
}

interface ProfilePhotoContextValue {
  readonly photo: ProfilePhoto | null;
  setPhoto(photo: ProfilePhoto): void;
}

const ProfilePhotoContext = createContext<ProfilePhotoContextValue | null>(null);

/** Profil fotoğrafı durumunu sağlar. */
export function ProfilePhotoProvider({ children }: { readonly children: ReactNode }) {
  const [photo, setPhoto] = useState<ProfilePhoto | null>(null);
  const value = useMemo(() => ({ photo, setPhoto }), [photo]);
  return <ProfilePhotoContext.Provider value={value}>{children}</ProfilePhotoContext.Provider>;
}

/** Profil fotoğrafını ve değiştiricisini döndürür. */
export function useProfilePhoto(): ProfilePhotoContextValue {
  const value = useContext(ProfilePhotoContext);
  if (!value) {
    throw new Error('useProfilePhoto, ProfilePhotoProvider içinde kullanılmalı.');
  }
  return value;
}
