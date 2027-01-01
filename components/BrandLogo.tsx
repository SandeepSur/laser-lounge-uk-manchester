import fs from "node:fs";
import path from "node:path";
import { SITE } from "@/data/site";

export function BrandLogo({
  variant = "light",
}: {
  variant?: "light" | "dark";
}) {
  const imagesDir = path.join(process.cwd(), "public", "images");
  const candidates = ["laser-lounge-logo.svg", "laser-lounge-logo.png"];
  const matched = candidates.find((file) =>
    fs.existsSync(path.join(imagesDir, file))
  );

  if (matched) {
    const src = `/images/${encodeURIComponent(matched)}`;
    if (variant === "dark") {
      return (
        <span className="inline-flex items-center bg-white px-3 py-1">
          <img
            src={src}
            alt={SITE.name}
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </span>
      );
    }

    return (
      <img
        src={src}
        alt={SITE.name}
        className="h-10 sm:h-11 w-auto object-contain"
      />
    );
  }

  const titleColor = variant === "dark" ? "text-white" : "text-olive";
  const subColor = variant === "dark" ? "text-white/75" : "text-olive/70";

  return (
    <span className="inline-flex flex-col leading-none">
      <span
        className={`font-display text-2xl sm:text-[26px] font-normal lowercase tracking-tight leading-none ${titleColor}`}
      >
        laser lounge
      </span>
      <span
        className={`mt-1 text-[9px] font-semibold uppercase tracking-[0.26em] leading-none ${subColor}`}
      >
        LASER HAIR REMOVAL
      </span>
    </span>
  );
}
