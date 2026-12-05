import { FiDownload } from "react-icons/fi";

const RESUME = "/Abin_Resume.pdf";

interface ResumeButtonProps {
  variant?: "solid" | "outline";
  label?: string;
  className?: string;
}

/**
 * Polished resume download pill.
 * Solid = black pill, outline = hairline pill. Both invert on hover and
 * carry a badge icon that flips with the pill.
 */
export default function ResumeButton({
  variant = "solid",
  label = "Download Resume",
  className = "",
}: ResumeButtonProps) {
  const pill =
    variant === "solid"
      ? "border-accent bg-accent text-background hover:bg-background hover:text-foreground"
      : "border-border text-foreground hover:border-accent hover:bg-accent hover:text-background";

  const badge =
    variant === "solid"
      ? "bg-background text-foreground group-hover:bg-accent group-hover:text-background"
      : "bg-accent text-background group-hover:bg-background group-hover:text-foreground";

  return (
    <a
      href={RESUME}
      download="Abin_Resume.pdf"
      aria-label={`${label} (PDF)`}
      className={`group inline-flex items-center gap-3 rounded-full border py-1 pl-5 pr-1 font-mono text-sm transition-colors duration-300 ${pill} ${className}`}
    >
      <span>{label}</span>
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${badge}`}
      >
        <FiDownload
          size={15}
          className="transition-transform duration-300 group-hover:translate-y-0.5"
          aria-hidden
        />
      </span>
    </a>
  );
}
