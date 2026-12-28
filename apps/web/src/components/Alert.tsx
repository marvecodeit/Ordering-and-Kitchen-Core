import { ReactNode } from "react";

type AlertVariant = "error" | "info";

interface AlertProps {
  children: ReactNode;
  variant?: AlertVariant;
  className?: string;
}

const variants: Record<AlertVariant, string> = {
  error: "bg-danger-bg border-danger text-danger",
  info: "bg-notice-bg border-plum-600 text-plum-900  ",
};

export function Alert({
  children,
  variant = "info",
  className = "",
}: AlertProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`rounded-md border px-3.5 py-3 text-sm font-medium leading-relaxed ${variants[variant]} ${className} `}
    >
      {children}{" "}
    </div>
  );
}
