import { SignInMode } from "../types";
interface BrandPanelProps {
  headline: string;
  mode: SignInMode;
}

// The Side Panel for Brand in the sign in page
export function BrandPanel({ headline, mode }: BrandPanelProps) {
  return (
    <aside className="relative flex flex-col justify-between overflow-hidden bg-plum-900 text-cream-50 min-h-40 px-6 py-5 md:min-h-72 md:px-10 md:py-8 lg:min-h-dvh lg:py-10 xl:px-12 ">
      {/* Brand header */}
      <header className="flex items-center justify-between ">
        <p className="font-playfair text-xl md:text-2xl ">TableTurn</p>
        <span className="text-[10px] uppercase tracking-widest opacity-60 ">
          R / v1.0
        </span>
      </header>

      {/* Brand content */}
      <div className="flex items-center justify-between gap-6 py-6 lg:flex-col lg:items-start lg:justify-center lg:gap-12 ">
        <div>
          <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-cream-50/60 ">
            {mode === "station" ? "Station" : "Staff"} Edition / 01
          </p>
          <p className="max-w-xl font-playfair font-normal text-3xl leading-[1.1] md:text-4xl lg:max-w-xs lg:text-5xl xl:text-6xl ">
            {headline}
          </p>
        </div>

        {/* Kettle illustration */}
        <img
          src="/images/pouring_kettle.svg"
          alt="Pouring Kettle"
          className="hidden object-contain md:block md:w-56 lg:w-full lg:max-w-80 "
        />
      </div>

      {/* Brand footer */}
      <footer className="text-[10px] uppercase tracking-wider text-cream-50/60 ">
        <hr className=" text-line mb-2 " />
        <div className="flex items-center justify-between ">
          <span>Cafe Operations</span>
          <span>{mode === "station" ? "Station" : "Staff"} access</span>
        </div>
      </footer>
    </aside>
  );
}
