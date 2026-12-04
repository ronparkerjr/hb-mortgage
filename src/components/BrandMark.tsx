import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  className?: string;
  variant?: "default" | "light";
  /** Hide the wordmark text if showing image only or compact view. */
  iconOnly?: boolean;
}

const NEW_LOGO_URL =
  "https://vibe.filesafe.space/1788700173943534517/attachments/c1b8d6e1-a3bc-43c9-8131-4a8cb5454d95.png";

/**
 * HB Mortgage Group brand mark using the official full house-roof logo image.
 * Supports light and default header/footer variants with contrast handling.
 */
export const BrandMark = ({
  className,
  variant = "default",
  iconOnly = false,
}: BrandMarkProps) => {
  return (
    <Link
      to="/"
      aria-label="HB Mortgage Group — home"
      className={cn("group inline-flex items-center gap-2", className)}
    >
      <img
        src={NEW_LOGO_URL}
        alt="HB Mortgage Group"
        className={cn(
          "h-12 w-auto max-w-[300px] object-contain py-0.5 transition-transform duration-300 group-hover:scale-105 sm:h-16 lg:h-20",
          variant === "light" && "brightness-0 invert",
        )}
      />
    </Link>
  );
};
