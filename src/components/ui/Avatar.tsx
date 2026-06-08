import Image from "next/image";
import { getAvatar } from "@/lib/images";

type AvatarProps = {
  src?: string;
  seed?: string;
  alt: string;
  size?: number;
  className?: string;
  ring?: boolean;
};

export function Avatar({
  src,
  seed,
  alt,
  size = 40,
  className = "",
  ring = false,
}: AvatarProps) {
  const imageSrc = src ?? (seed ? getAvatar(seed) : undefined);
  const ringClass = ring ? "ring-2 ring-white/20" : "";

  if (!imageSrc) {
    return (
      <div
        className={`shrink-0 rounded-full bg-gradient-to-br from-bond-400 to-indigo-400 ${ringClass} ${className}`}
        style={{ width: size, height: size }}
        aria-label={alt}
      />
    );
  }

  return (
    <Image
      src={imageSrc}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ${ringClass} ${className}`}
    />
  );
}
