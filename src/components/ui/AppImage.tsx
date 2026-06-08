import Image from "next/image";

type AppImageProps = {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  sizes?: string;
  priority?: boolean;
};

export function AppImage({
  src,
  alt,
  className = "",
  aspectClass = "aspect-square",
  sizes = "(max-width: 768px) 100vw, 400px",
  priority = false,
}: AppImageProps) {
  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
