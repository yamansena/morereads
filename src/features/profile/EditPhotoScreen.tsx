/**
 * Profil fotoğrafı düzenleme: galeriden seçme, 1:1 / 4:5 kırpma, döndürme ve parlaklık.
 *
 * Önizleme anlıktır (CSS benzeri dönüşümlerle); gerçek kırpma ve döndürme yalnızca Kaydet'te
 * native olarak uygulanır. Böylece kaydırıcı hareket ettikçe pahalı görüntü işleme yapılmaz.
 */
import { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Slider from '@react-native-community/slider';
import * as ImagePicker from 'expo-image-picker';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/components/AppText';
import { Avatar, brightnessOverlay } from '@/components/Avatar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Screen } from '@/components/Screen';
import { SegmentedControl } from '@/components/SegmentedControl';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useTheme } from '@/theme/ThemeProvider';
import { ASPECT_RATIOS, computeCenteredCrop, nextRotation, rotatedSize, type PhotoAspect, type Rotation } from './photoOps';
import { useProfilePhoto } from './ProfilePhotoProvider';

interface SourceImage {
  readonly uri: string;
  readonly width: number;
  readonly height: number;
}

const PREVIEW_HEIGHT = 280;

/** Fotoğraf düzenleme ekranı. */
export function EditPhotoScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors, spacing, radius } = useTheme();
  const user = useCurrentUser();
  const { photo, setPhoto } = useProfilePhoto();

  // Daha önce düzenlenmiş fotoğraf varsa orijinalinden ve önceki ayarlarla başlanır.
  const [source, setSource] = useState<SourceImage | null>(
    photo ? { uri: photo.originalUri, width: photo.originalWidth, height: photo.originalHeight } : null,
  );
  const [aspect, setAspect] = useState<PhotoAspect>(photo?.aspect ?? '1:1');
  const [rotation, setRotation] = useState<Rotation>(photo?.rotation ?? 0);
  const [brightness, setBrightness] = useState(photo?.brightness ?? 0);
  const [status, setStatus] = useState<'idle' | 'saving' | 'error' | 'permissionDenied'>('idle');

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setStatus('permissionDenied');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 1 });
    const asset = result.canceled ? undefined : result.assets[0];
    if (asset) {
      setSource({ uri: asset.uri, width: asset.width, height: asset.height });
      setRotation(0);
      setStatus('idle');
    }
  };

  const save = async () => {
    if (!source) return;
    setStatus('saving');
    try {
      // Önce döndürüp sonra kırpıyoruz: kırpma dikdörtgeni kullanıcının önizlemede gördüğü (döndürülmüş) görüntüye göre hesaplanır.
      const size = rotatedSize(source.width, source.height, rotation);
      const context = ImageManipulator.manipulate(source.uri);
      context.rotate(rotation).crop(computeCenteredCrop(size.width, size.height, aspect));
      const rendered = await context.renderAsync();
      const saved = await rendered.saveAsync({ format: SaveFormat.JPEG, compress: 0.9 });
      setPhoto({
        originalUri: source.uri,
        originalWidth: source.width,
        originalHeight: source.height,
        editedUri: saved.uri,
        aspect,
        rotation,
        brightness,
      });
      router.back();
    } catch {
      setStatus('error');
    }
  };

  const previewWidth = PREVIEW_HEIGHT * ASPECT_RATIOS[aspect];
  const overlay = brightnessOverlay(brightness);

  return (
    <Screen scroll testID="edit-photo-screen">
      <View style={styles.center}>
        <View
          accessible
          accessibilityRole="image"
          accessibilityLabel={t('photoEditor.previewLabel')}
          style={[styles.preview, { width: previewWidth, height: PREVIEW_HEIGHT, borderRadius: radius.lg, borderColor: colors.border }]}
        >
          {source ? (
            <>
              <Image
                source={{ uri: source.uri }}
                resizeMode="cover"
                style={[StyleSheet.absoluteFill, { transform: [{ rotate: `${rotation}deg` }] }]}
              />
              {overlay.opacity > 0 ? (
                <View style={[StyleSheet.absoluteFill, { backgroundColor: overlay.color, opacity: overlay.opacity }]} />
              ) : null}
            </>
          ) : (
            <Avatar name={user.data?.name ?? ''} uri={null} size={PREVIEW_HEIGHT * 0.6} accessibilityLabel={t('photoEditor.previewLabel')} />
          )}
        </View>
      </View>

      <Button variant="secondary" label={t('photoEditor.pickFromLibrary')} onPress={() => void pickImage()} />
      {status === 'permissionDenied' ? (
        <AppText tone="danger" accessibilityLiveRegion="assertive">
          {t('photoEditor.permissionDenied')}
        </AppText>
      ) : null}

      <Card style={{ gap: spacing.md }}>
        <AppText weight="semibold">{t('photoEditor.aspectLabel')}</AppText>
        <SegmentedControl
          role="radio"
          accessibilityLabel={t('photoEditor.aspectLabel')}
          value={aspect}
          onChange={setAspect}
          options={[
            { value: '1:1', label: t('photoEditor.aspectSquare') },
            { value: '4:5', label: t('photoEditor.aspectPortrait') },
          ]}
        />
        <Button variant="secondary" label={t('photoEditor.rotate')} onPress={() => setRotation(nextRotation)} disabled={!source} />
        <View style={styles.sliderHeader}>
          <AppText weight="semibold">{t('photoEditor.brightness')}</AppText>
          <AppText tone="muted">{t('photoEditor.brightnessValue', { value: brightness > 0 ? `+${brightness}` : `${brightness}` })}</AppText>
        </View>
        <Slider
          testID="brightness-slider"
          accessibilityLabel={t('photoEditor.brightness')}
          accessibilityValue={{ min: -50, max: 50, now: brightness }}
          minimumValue={-50}
          maximumValue={50}
          step={1}
          value={brightness}
          onValueChange={(value) => setBrightness(Math.round(value))}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.accent}
          disabled={!source}
          style={styles.slider}
        />
      </Card>

      {status === 'error' ? (
        <AppText tone="danger" accessibilityLiveRegion="assertive">
          {t('photoEditor.saveError')}
        </AppText>
      ) : null}
      <View style={[styles.actions, { gap: spacing.md }]}>
        <View style={styles.flex}>
          <Button variant="secondary" label={t('common.cancel')} onPress={() => router.back()} />
        </View>
        <View style={styles.flex}>
          <Button label={t('common.save')} onPress={() => void save()} disabled={!source} loading={status === 'saving'} />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  preview: { overflow: 'hidden', borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  sliderHeader: { flexDirection: 'row', justifyContent: 'space-between' },
  slider: { minHeight: 44 },
  actions: { flexDirection: 'row' },
  flex: { flex: 1 },
});
