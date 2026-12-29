import { ListIcon, SignOutIcon } from "@phosphor-icons/react";
import { SessionUser } from "../../types";
import { Badge } from "../Badge";
import { WorkspaceNavigation } from "./WorkspaceNavigation";
import { Button } from "../Button";

interface DashboardHeaderProps {
  user: SessionUser;
  selectedCafe: string;
  canSelectCafe: boolean;
  onSignOut: () => void;
  onOpenMenu: () => void;
  onSelectCafe: () => void;
}

export function DashboardHeader({
  user,
  selectedCafe,
  canSelectCafe,
  onSignOut,
  onOpenMenu,
  onSelectCafe,
}: DashboardHeaderProps) {
  return (
    <header className="border-b border-line/20 bg-cream-50">
      <div className="mx-auto w-full max-w-360 px-6 md:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4 pt-5">
          <div className="flex items-center gap-3 basis-4/5 ">
            <span className="font-playfair text-xl text-ink md:text-2xl">
              Kettle &amp; Crumb
            </span>

            <span
              className="
                hidden text-[9px] uppercase
                tracking-widest text-ink-soft lg:block
              "
            >
              {user.station ? "Station workspace" : "Staff workspace"}
            </span>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="text-xs font-semibold">{user.name}</span>

            <Badge>{user.role}</Badge>

            <Button
              variant="quiet"
              type="button"
              onClick={onSignOut}
              className=""
            >
              <SignOutIcon size={20} />
            </Button>
          </div>

          <Button
            variant="quiet"
            size="sm"
            type="button"
            onClick={onOpenMenu}
            className="basis-1/5 py-3 border-plum-700/20 "
          >
            Menu <ListIcon size={20} />
          </Button>
        </div>

        <WorkspaceNavigation
          cafe={selectedCafe}
          canSelectCafe={canSelectCafe}
          onSelectCafe={onSelectCafe}
        />
      </div>
    </header>
  );
}
