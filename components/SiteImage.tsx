import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

interface SiteImageProps {
  filename: string;
  fallbackFilename?: string;
  alt: string;
  aspectClass: string;
  roundedClass?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  objectPosition?: string;
}

const IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

function resolveImageFile(imagesDir: string, filename?: string): string | null {
  if (!filename) return null;
  if (fs.existsSync(path.join(imagesDir, filename))) {
    return filename;
  }
  const base = filename.replace(/\.[^/.]+$/, "");
  for (const ext of IMAGE_EXTS) {
    const candidate = `${base}${ext}`;
    if (fs.existsSync(path.join(imagesDir, candidate))) {
      return candidate;
    }
  }
  return null;
}

export function SiteImage({
  filename,
  fallbackFilename,
  alt,
  aspectClass,
  roundedClass = "rounded-none",
  sizes = "100vw",
  priority = false,
  className = "",
  objectPosition = "object-center",
}: SiteImageProps) {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const resolvedFile =
    resolveImageFile(imagesDir, filename) ??
    resolveImageFile(imagesDir, fallbackFilename);

  if (resolvedFile) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-stone ${roundedClass} ${aspectClass} ${className}`}
      >
        <Image
          src={`/images/${encodeURIComponent(resolvedFile)}`}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${objectPosition}`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex w-full items-center justify-center overflow-hidden border border-olive/15 bg-stone ${roundedClass} ${aspectClass} ${className}`}
    >
      <span className="px-4 py-1.5 text-center text-xs font-medium tracking-wide text-olive/70">
        {filename}
      </span>
    </div>
  );
}
