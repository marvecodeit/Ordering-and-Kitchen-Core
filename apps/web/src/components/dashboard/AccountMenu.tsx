import { HouseIcon, SignOutIcon, XIcon } from "@phosphor-icons/react";
import { Button } from "../Button";
import { Badge } from "../Badge";
import { Modal } from "../Modal";
import { useId } from "react";
import { SessionUser } from "../../types";

interface AccountMenuProps {
  isOpen: boolean;
  user: SessionUser;
  currentCafe: string;
  onClose: () => void;
  onSignOut: () => void;
}

export function AccountMenu({
  isOpen,
  user,
  currentCafe,
  onClose,
  onSignOut,
}: AccountMenuProps) {
  const titleId = useId();

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      titleId={titleId}
      position="bottom"
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="basis-2/3 text-[10px] font-medium uppercase tracking-widest text-ink-soft">
          Workspace / Navigation
        </span>

        <Button
          variant="quiet"
          type="button"
          onClick={onClose}
          className="basis-1/3 px-2 py-2 border-plum-700/20 "
        >
          Close
        </Button>
      </div>

      <div className="space-y-3">
        <h2 id={titleId} className="font-playfair text-3xl text-ink">
          {user.name}
        </h2>

        <Badge>{user.role}</Badge>

        <p className="text-sm text-ink-soft">{currentCafe}</p>

        {user.station && (
          <p className="text-xs text-ink-soft">{user.station} station</p>
        )}
      </div>

      <div className="mt-5 space-y-3 border-t border-line/20 pt-5">
        <Button
          variant="quiet"
          type="button"
          onClick={onClose}
          className="w-full bg-notice-bg text-plum-700"
        >
          <HouseIcon size={18} aria-hidden="true" />
        </Button>

        <Button
          variant="quiet"
          type="button"
          onClick={onSignOut}
          className="flex w-full items-center justify-center gap-2"
        >
          <SignOutIcon size={18} aria-hidden="true" />
        </Button>
      </div>
    </Modal>
  );
}
