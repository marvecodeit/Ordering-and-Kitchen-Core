import { Link } from "react-router-dom";
import type { LinkProps } from "react-router-dom";

interface TextLinkProps extends LinkProps {
  variant?: "default" | "muted";
}

const baseStyles = `
  font-semibold underline-offset-4
  rounded-sm transition-colors duration-200
  hover:underline
  focus-visible:outline-2
  focus-visible:outline-offset-4
  focus-visible:outline-plum-600
`;

const variants = {
  default: "text-plum-700 hover:text-plum-600",
  muted: "text-ink-soft hover:text-plum-700",
};

export function TextLink({
  children,
  variant = "default",
  className = "",
  ...props
}: TextLinkProps) {
  return (
    <Link
      {...props}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
