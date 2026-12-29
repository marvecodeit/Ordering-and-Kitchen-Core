import { CaretDownIcon } from "@phosphor-icons/react";
import { Button } from "../Button";

interface WorkspaceNavigationProps {
  cafe: string;
  canSelectCafe: boolean;
  onSelectCafe: () => void;
}

export function WorkspaceNavigation({
  cafe,
  canSelectCafe,
  onSelectCafe,
}: WorkspaceNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <nav aria-label="Breadcrumb" className="text-[9px] basis-4/7 ">
        <span className="font-semibold uppercase tracking-widest text-plum-600">
          Workspace
        </span>

        <span className="mx-2 text-[10px] text-ink-soft">/</span>

        <span aria-current="page" className="text-[10px] text-ink">
          Home
        </span>
      </nav>

      {canSelectCafe ? (
        <Button
          variant="quiet"
          size="sm"
          type="button"
          onClick={onSelectCafe}
          className="basis-3/7 py-3 border-plum-700/20"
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
