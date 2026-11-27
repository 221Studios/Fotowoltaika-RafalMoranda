import Image from "next/image";
import { withBasePath } from "@/lib/withBasePath";

export default function ResponsiveHeroImage({ className }) {
  return (
    <picture>
      <source
        media="(max-width: 767px)"
        srcSet={withBasePath("/images/home/hero-mobile.webp")}
      />
      <Image
        className={className}
        src={withBasePath("/images/home/hero.webp")}
        alt=""
        width={2560}
        height={1067}
        loading="eager"
        fetchPriority="high"
        unoptimized
      />
    </picture>
  );
}
