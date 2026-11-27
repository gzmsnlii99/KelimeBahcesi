export interface AvatarOption {
  id: string;
  label: string;
  src: string;
}

/**
 * Öğretici çocuk karakterleri tarzında, bu proje için özel çizilmiş SVG avatarlar.
 * Telif riski olmaması için hazır çizgi film karakterleri kullanılmadı.
 */
export const AVATAR_OPTIONS: readonly AvatarOption[] = [
  { id: 'tavsan', label: 'Tavşan', src: '/avatars/tavsan.svg' },
  { id: 'kedi', label: 'Kedi', src: '/avatars/kedi.svg' },
  { id: 'dinozor', label: 'Dinozor', src: '/avatars/dinozor.svg' },
  { id: 'baykus', label: 'Baykuş', src: '/avatars/baykus.svg' },
  { id: 'panda', label: 'Panda', src: '/avatars/panda.svg' },
  { id: 'tilki', label: 'Tilki', src: '/avatars/tilki.svg' },
  { id: 'ari', label: 'Arı', src: '/avatars/ari.svg' },
  { id: 'robot', label: 'Robot', src: '/avatars/robot.svg' },
] as const;

export const DEFAULT_AVATAR = AVATAR_OPTIONS[0].src;

/** Eski profiller emoji saklar, yeni profiller görsel yolu saklar. */
export function isAvatarImage(value: string): boolean {
  return value.startsWith('/') || value.startsWith('http');
}

/** GitHub Pages gibi alt dizin yayınlarında avatar yolunu BASE_URL ile birleştirir. */
export function resolveAvatarSrc(value: string): string {
  if (value.startsWith('/avatars/')) {
    return `${import.meta.env.BASE_URL}${value.slice(1)}`;
  }
  return value;
}
