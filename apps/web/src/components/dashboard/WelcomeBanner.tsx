import { ReactNode } from "react";

interface WelcomeBannerProps {
  heading: string;
  description: string;
  accessLabel: string;
  children: ReactNode;
}

export function WelcomeBanner({
  heading,
  description,
  accessLabel,
  children,
}: WelcomeBannerProps) {
  return (
    <section
      className="
        flex flex-col overflow-hidden
        rounded-xl bg-plum-900
        text-cream-50
        lg:flex-row
      "
    >
      <div className="flex flex-1 flex-col justify-center px-6 py-5 md:p-10 lg:p-8">
        <div className="mb-1 flex items-center justify-between text-cream-100">
          <span
            className="
              text-[10px] font-medium uppercase
              tracking-widest text-cream-100/70
            "
          >
            {accessLabel} / Workspace
          </span>

          <span
            aria-hidden="true"
            className="tracking-widest text-cream-100/60"
          >
            ···
          </span>
        </div>

        <h1
          className="
            font-playfair text-[32px] leading-tight
            md:text-[44px] lg:text-[48px]
          "
        >
          {heading}
        </h1>

        <p className="mt-4 text-sm leading-relaxed text-cream-100/80">
          {description}
        </p>
      </div>

      {children}
    </section>
  );
}
