import { ReactNode } from "react";
import { BrandPanel } from "../components/BrandPanel";

interface AuthLayoutProps {
  headline: string;
  children: ReactNode;
}

// Controls the Layout for the Sign in page
export function AuthLayout({ headline, children }: AuthLayoutProps) {
  return (
    <main className="signin">
      <BrandPanel headline={headline} />

      <section className="signin__panel">{children}</section>
    </main>
  );
}
