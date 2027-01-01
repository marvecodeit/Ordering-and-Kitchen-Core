import { ListIcon } from "@phosphor-icons/react";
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
  currentPage?: string;
}

export function DashboardHeader({
  user,
  selectedCafe,
  canSelectCafe,
  onSignOut,
  onOpenMenu,
  onSelectCafe,
  currentPage = "Home",
}: DashboardHeaderProps) {
  return (
    <header className="border-b-[0.5px] border-line/60 bg-cream-50">
      <div className="mx-auto w-full max-w-360 px-6 md:px-10 ">
        <div className="flex items-center justify-between gap-4 pt-5 md:basis-3/5 lg:basis-3/7">
          <div className="flex items-center gap-3 basis-4/5 md:basis-0 ">
            <span className="shrink-0 whitespace-nowrap font-playfair text-xl text-ink md:text-2xl">
              Kettle &amp; Crumb
            </span>

            <span
              className="
                hidden text-[9px] uppercase
                tracking-widest text-ink-soft shrink-0 whitespace-nowrap md:block
              "
            >
              {user.station ? "Station workspace" : "Staff workspace"}
            </span>
          </div>

          <div className="hidden items-center gap-3 justify-end md:flex md:basis-2/5 lg:basis-2/7 ">
            <span className="shrink-0 whitespace-nowrap text-xs font-semibold">
              {user.name}
            </span>

            <Badge>{user.role}</Badge>

            <Button
              variant="quiet"
              fullWidth={false}
              size="sm"
              type="button"
              onClick={onSignOut}
              className="border-plum-700/20 py-3 "
            >
              Sign Out
            </Button>
          </div>

          <Button
            variant="quiet"
            size="sm"
            type="button"
            onClick={onOpenMenu}
            className="basis-1/5 border-plum-700/20 py-3 md:hidden md:basis-0 "
          >
            Menu <ListIcon size={20} />
          </Button>
        </div>

        <WorkspaceNavigation
          cafe={selectedCafe}
          canSelectCafe={canSelectCafe}
          onSelectCafe={onSelectCafe}
          currentPage={currentPage}
        />
      </div>
    </header>
  );
}
