import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { DASHBOARD_CONFIG } from "../config/dashboard.config";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { WelcomeBanner } from "../components/dashboard/WelcomeBanner";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { RolePass } from "../components/dashboard/RolePass";
import { WorkspaceCard } from "../components/dashboard/WorkspaceCard";
import { AccountMenu } from "../components/dashboard/AccountMenu";
import { CafeSelector } from "../components/dashboard/CafeSelector";
import { MOCK_CAFES } from "../mocks/cafes.mock";
import { useCafeSelection } from "../hooks/useCafeSelection";

type DashboardDialog = "account" | "cafe" | null;

export function HomePage() {
  const { session, signOut } = useAuth();

  const [activeDialog, setActiveDialog] = useState<DashboardDialog>(null);

  const user = session?.user;

  const config = user ? DASHBOARD_CONFIG[user.role] : null;

  const canSelectCafe = !!config?.canSelectCafe && user?.cafe === null;

  const { selectedCafe, currentCafe, selectCafe } = useCafeSelection({
    cafes: MOCK_CAFES,
    assignedCafe: user?.cafe ?? null,
    canSelectCafe,
  });

  if (!user || !config) return null;

  const isCashier = user.role === "Cashier";

  function closeDialog() {
    setActiveDialog(null);
  }

  function handleSignOut() {
    closeDialog();
    signOut();
  }

  function handleCafeSelection(cafeName: string | null) {
    const isSuccessful = selectCafe(cafeName);

    if (isSuccessful) {
      closeDialog();
    }
  }

  return (
    <DashboardLayout
      header={
        <DashboardHeader
          user={user}
          selectedCafe={currentCafe}
          canSelectCafe={canSelectCafe}
          onSignOut={handleSignOut}
          onOpenMenu={() => setActiveDialog("account")}
          onSelectCafe={() => setActiveDialog("cafe")}
        />
      }
    >
      <WelcomeBanner
        heading={config.heading(user)}
        description={config.description}
        accessLabel={config.accessLabel}
      >
        <RolePass user={user} readOnly={config.readOnly} />
      </WelcomeBanner>

      <section className="mt-6">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-widest text-ink-soft ">
          <h2 className="font-medium ">Workspace tools</h2>
          <span className=" ">Release / 01</span>
        </div>

        <WorkspaceCard
          title={config.workspaceTitle}
          description={
            isCashier ? "Create and manage customer orders" : undefined
          }
          status={isCashier ? "Available" : undefined}
          to={isCashier ? "/workspace/order" : undefined}
        />
      </section>

      <AccountMenu
        isOpen={activeDialog === "account"}
        user={user}
        currentCafe={currentCafe}
        onClose={closeDialog}
        onSignOut={handleSignOut}
      />

      {canSelectCafe && (
        <CafeSelector
          isOpen={activeDialog === "cafe"}
          cafes={MOCK_CAFES}
          selectedCafe={selectedCafe}
          onSelect={handleCafeSelection}
          onClose={closeDialog}
        />
      )}
    </DashboardLayout>
  );
}
