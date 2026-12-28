import { ReactNode } from "react";
import { BrandPanel } from "../components/BrandPanel";
import { SignInMode } from "../types";
interface AuthLayoutProps {
  headline: string;
  mode: SignInMode;
  children: ReactNode;
}

// Controls the Layout for the Sign in page
export function AuthLayout({ headline, mode, children }: AuthLayoutProps) {
  return (
    <main className=" grid min-h-dvh grid-cols-1 grid-rows-[auto_1fr] lg:grid-cols-[36%_64%] lg:grid-rows-1 ">
      <BrandPanel headline={headline} mode={mode} />

      <section className="relative flex flex-col bg-cream-50 px-6 py-5 md:px-10 md:py-8 lg:px-12 ">
        <header className="flex items-center justify-between text-[10px] font-medium uppercase tracking-widest text-ink-soft ">
          <span>TableTurn / Access</span>
          <span>01</span>
        </header>
        <div className="flex flex-1 items-center justify-center py=12 md:py-20 lg:py-12 ">
          {children}
        </div>
        <footer className="text-right text-[10px] text-ink-soft ">
          <hr className=" text-line mb-2 " />
          <div className="flex items-center justify-between ">
            <span className="font-playfair ">TableTurn</span>
            <span className="uppercase ">
              {mode === "station" ? "Station" : "Staff"} Workspace
            </span>
          </div>
        </footer>
      </section>
    </main>
  );
}
