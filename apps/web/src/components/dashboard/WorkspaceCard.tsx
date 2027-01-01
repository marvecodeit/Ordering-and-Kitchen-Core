import { ArrowRightIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

interface WorkspaceCardProps {
  number?: string;
  title: string;
  description?: string;
  status?: string;
  to?: string;
}

export function WorkspaceCard({
  number = "01",
  title,
  description = "Coming in a later slice",
  status = "Upcoming",
  to,
}: WorkspaceCardProps) {
  const baseStyles = `
    flex items-center gap-4 rounded-md
        border border-line/20 bg-cream-50
        p-4 md:gap-6 md:p-6
  `;

  const content = (
    <>
      <div
        className="
          grid size-12 shrink-0 place-items-center
          rounded-sm bg-plum-600/20
          font-playfair text-lg text-plum-700
          md:size-16 md:text-xl
        "
      >
        {number}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-playfair text-lg text-ink md:text-2xl">{title}</h3>

        <p className="mt-1 text-xs text-ink-soft md:text-sm">{description}</p>
      </div>

      <span
        className="
          hidden text-[10px] font-medium
          uppercase tracking-widest
          text-ink-soft md:block
        "
      >
        {status}
      </span>

      {to && (
        <ArrowRightIcon
          size={20}
          className="shrink-0 text-plum-700 "
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        className={`${baseStyles} cursor-pointer transition-colors hover:border-plum-700/40 hover:bg-cream-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum-600 `}
      >
        {content}
      </Link>
    );
  }
}
