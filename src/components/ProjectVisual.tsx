import Image from "next/image";

interface ProjectVisualProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  sizes?: string;
}

export function ProjectVisual({
  src,
  alt,
  aspectClass = "aspect-[16/10]",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw",
}: ProjectVisualProps) {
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
