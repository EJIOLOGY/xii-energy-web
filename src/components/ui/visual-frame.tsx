import Image from "next/image";

interface VisualFrameProps {
  image: {
    src: string;
    alt: string;
  } | null;
  fallbackGradient: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Server-safe visual frame: renders `<Image>` when a verified local image exists,
 * and falls back cleanly to the assigned brand gradient container when `image` is null,
 * avoiding failed image requests.
 */
export function VisualFrame({
  image,
  fallbackGradient,
  sizes,
  priority = false,
  className = "",
  imgClassName = "",
}: VisualFrameProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ background: fallbackGradient }}
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={sizes}
          quality={84}
          className={`object-cover ${imgClassName}`}
        />
      )}
    </div>
  );
}
