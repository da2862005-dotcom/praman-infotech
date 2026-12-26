import Image from "next/image";

interface ProjectVisualProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  sizes?: string;
  mode?: "screenshot" | "logo";
}

export function ProjectVisual({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw",
  mode = "screenshot",
}: ProjectVisualProps) {
  if (mode === "logo") {
    return (
      <div
        className={`relative flex ${aspectClass} w-full items-center justify-center overflow-hidden bg-white p-8 sm:p-10`}
      >
        <div className="relative h-full w-full max-w-[190px] sm:max-w-[220px]">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={sizes}
            className="object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <span className="absolute bottom-3 left-3 rounded-full border border-[#DCE6F7] bg-[#F6F9FF] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0868E8]">
          Client Brand
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden bg-[#F2F5FA]`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
      />
    </div>
  );
}
