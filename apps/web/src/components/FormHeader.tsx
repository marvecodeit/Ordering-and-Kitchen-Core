import { ReactNode } from "react";
import { Badge } from "./Badge";

interface FormHeaderProps {
  badge?: ReactNode;
  title: string;
  description?: string;
  className?: string;
}

export function FormHeader({
  badge,
  title,
  description,
  className = "",
}: FormHeaderProps) {
  return (
    <header className={`mb-8 ${className}`}>
      {badge != null && <Badge className="mb-4 uppercase">{badge}</Badge>}

      <h1
        className="
          mb-2 font-playfair font-normal
          text-3xl leading-tight
          text-ink md:text-4xl lg:text-[42px]
        "
      >
        {title}
      </h1>

      {description && (
        <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
      )}
    </header>
  );
}
