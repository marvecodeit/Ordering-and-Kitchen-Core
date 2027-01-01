import { ReactNode } from "react";
import { DashboardFooter } from "../components/dashboard/DashboardFooter";

interface DashboardLayoutProps {
  header: ReactNode;
  children: ReactNode;
}

export function DashboardLayout({ header, children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-cream-100 font-inter text-ink ">
      {header}
      <main className="mx-auto w-full max-w-96 flex-1 px-6 py-6 md:max-w-full md:px-10 md:py-10 lg:py-7 ">
        {children}
      </main>
      <DashboardFooter />
    </div>
  );
}
