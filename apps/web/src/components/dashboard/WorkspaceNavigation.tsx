import { CaretDownIcon } from "@phosphor-icons/react";
import { Button } from "../Button";
import { Link } from "react-router-dom";

interface WorkspaceNavigationProps {
  cafe: string;
  canSelectCafe: boolean;
  onSelectCafe: () => void;
  currentPage?: string;
}

export function WorkspaceNavigation({
  cafe,
  canSelectCafe,
  onSelectCafe,
  currentPage = "Home",
}: WorkspaceNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <nav
        aria-label="Breadcrumb"
        className="text-[9px] basis-4/7 md:basis-4/7 "
      >
        {currentPage === "Home" ? (
          <span className="font-semibold uppercase tracking-widest text-plum-600">
            Workspace
          </span>
        ) : (
          <Link
            to="/dashboard"
            className="
              font-semibold uppercase tracking-widest
              text-plum-600 hover:underline
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-plum-600
            "
          >
            Workspace
          </Link>
        )}

        <span aria-hidden="true" className="mx-2 text-[10px] text-ink-soft">
          /
        </span>

        <span aria-current="page" className="text-[10px] text-ink">
          {currentPage}
        </span>
      </nav>

      {canSelectCafe ? (
        <Button
          variant="quiet"
          size="sm"
          type="button"
          onClick={onSelectCafe}
          className="basis-3/7 py-3 shrink-0 whitespace-nowrap border-plum-700/20 md:basis-1/7 lg:basis-1/10 "
        >
          {cafe}
          <CaretDownIcon size={20} />
        </Button>
      ) : (
        <span className="text-xs font-medium text-ink-soft">{cafe}</span>
      )}
    </div>
  );
}
