import Image from "next/image";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** Logo officiel de l'ONG (image horizontale). */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <a
      href="#accueil"
      aria-label={`${siteConfig.name} — retour à l'accueil`}
      className={cn("inline-flex items-center", className)}
    >
      <Image
        src="/logo/logo.webp"
        alt={siteConfig.name}
        width={1024}
        height={341}
        priority={priority}
        className="h-10 w-auto md:h-12"
      />
    </a>
  );
}
