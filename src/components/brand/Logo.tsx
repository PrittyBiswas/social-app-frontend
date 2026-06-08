import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/images";
import { routes } from "@/lib/navigation";

type LogoProps = {
  variant?: "icon" | "full";
  href?: string;
  className?: string;
};

export function Logo({ variant = "full", href = routes.home, className = "" }: LogoProps) {
  return (
    <Link
      href={href}
      className={`flex items-center ${className}`}
      aria-label="Bondly Connect home"
    >
      {variant === "icon" ? (
        <Image
          src={brand.logoIcon}
          alt="Bondly Connect"
          width={36}
          height={36}
          className="h-9 w-9"
          priority
        />
      ) : (
        <>
          <Image
            src={brand.logoIcon}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 sm:hidden"
            priority
            aria-hidden
          />
          <Image
            src={brand.logo}
            alt="Bondly Connect"
            width={180}
            height={36}
            className="hidden h-9 w-auto sm:block"
            priority
          />
        </>
      )}
    </Link>
  );
}
