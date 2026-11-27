import { isAvatarImage, resolveAvatarSrc } from '../data/avatars';

interface AvatarProps {
  value: string;
  className?: string;
}

/** Profil avatarı: yeni görsel avatarları ve eski emoji kayıtlarını gösterir. */
export function Avatar({ value, className }: AvatarProps) {
  if (isAvatarImage(value)) {
    return (
      <img
        src={resolveAvatarSrc(value)}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={className ? `avatar-img ${className}` : 'avatar-img'}
      />
    );
  }

  return <span className={className} aria-hidden="true">{value}</span>;
}
