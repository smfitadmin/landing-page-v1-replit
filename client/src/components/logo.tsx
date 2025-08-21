import fullLogoPath from "@assets/full_logo_2_1755754281925.png";
import iconLogoPath from "@assets/icon_2_1755754276135.png";

interface LogoProps {
  variant?: "full" | "icon";
  className?: string;
  alt?: string;
}

export default function Logo({ 
  variant = "full", 
  className = "h-8 w-auto",
  alt = "Selfmade Finance Logo"
}: LogoProps) {
  const logoPath = variant === "full" ? fullLogoPath : iconLogoPath;
  
  return (
    <img 
      src={logoPath} 
      alt={alt}
      className={className}
      data-testid={`logo-${variant}`}
    />
  );
}
