import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { DashboardLayout } from "../layouts/DashboardLayout";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { AccountMenu } from "../components/dashboard/AccountMenu";
import { formatDateTime } from "../utils/date";
import { MENU_CATEGORIES, MOCK_MENU } from "../mocks/menu.mock";
import { MenuItem } from "../types/menu";
import { Alert } from "../components/Alert";
import { CafeMenu } from "../components/order/CafeMenu";

export function CashierOrderPage() {
  const { session, signOut } = useAuth();

  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  if (!session) return null;

  const { user } = session;

  const currentCafe = user.cafe ?? "No cafe selected";

  function handleSignOut() {
    setIsAccountMenuOpen(false);
    signOut();
  }

  function handleAddItem(item: MenuItem) {
    console.log("Add item:", item);
  }

  function handleCustomizeItem(item: MenuItem) {
    console.log("Customize item:", item);
  }

  return (
    <DashboardLayout
      header={
        <DashboardHeader
          user={user}
          selectedCafe={currentCafe}
          canSelectCafe={false}
          currentPage="Order"
          onSignOut={handleSignOut}
          onOpenMenu={() => setIsAccountMenuOpen(true)}
          onSelectCafe={() => {}}
        />
      }
    >
      {user.cafe ? (
        <div
          className="grid grid-cols-1 items-start gap-6
            md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] "
        >
          {/* Cafe Menu */}
          <CafeMenu
            items={MOCK_MENU}
            cafeName={currentCafe}
            cashierName={user.name}
            currentTime={`${formatDateTime(new Date())} IST`}
            happyHourActive={true}
            onAdd={handleAddItem}
            onCustomize={handleCustomizeItem}
          />

          {/* Current Order */}
          <aside
            className="
              hidden min-w-0 rounded-md
              border border-line/20 bg-cream-50
              p-4 md:block
            "
          >
            <h2 className="font-playfair text-2xl text-ink">Current Order</h2>
            {/* Order components will go here */}
          </aside>
        </div>
      ) : (
        <Alert variant="error">
          No cafe has been assigned to your account. Contact your administrator
          to continue.
        </Alert>
      )}

      <AccountMenu
        isOpen={isAccountMenuOpen}
        user={user}
        currentCafe={currentCafe}
        onClose={() => setIsAccountMenuOpen(false)}
        onSignOut={handleSignOut}
      />
    </DashboardLayout>
  );
}
