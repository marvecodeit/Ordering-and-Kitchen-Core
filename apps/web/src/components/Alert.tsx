import { ReactNode } from "react";

type AlertVariant = "error" | "info" | "success";

interface AlertProps {
  children: ReactNode;
  variant?: AlertVariant;
  className?: string;
}

const variants: Record<AlertVariant, string> = {
  error: "border-danger bg-danger-bg text-danger",
  info: "border-blue-300 bg-blue-50 text-blue-800  ",
  success: "border-green-300 bg-green-50 text-green-800",
};

export function Alert({
  children,
  variant = "info",
  className = "",
}: AlertProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`rounded-lg border-2 px-3.5 py-3 font-medium ${variants[variant]} ${className} `}
    >
      {children}{" "}
    </div>
  );
}
