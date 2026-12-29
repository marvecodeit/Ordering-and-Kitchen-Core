import { SessionUser, UserRole } from "../types";

interface DashboardConfig {
  heading: (user: SessionUser) => string;
  description: string;
  workspaceTitle: string;
  accessLabel: string;
  canSelectCafe: boolean;
  readOnly: boolean;
}

function getFirstName(name: string) {
  return name.trim().split(/\s+/)[0];
}

export const DASHBOARD_CONFIG: Record<UserRole, DashboardConfig> = {
  Administrator: {
    heading: (user) => `Welcome, ${getFirstName(user.name)}.`,
    description: "Your workspace connects all five cafes.",
    workspaceTitle: "Cafe overview",
    accessLabel: "Staff access",
    canSelectCafe: true,
    readOnly: false,
  },
  "Cafe Manager": {
    heading: (user) => `Welcome, ${getFirstName(user.name)}.`,
    description: "Your workspace is scoped to your cafe.",
    workspaceTitle: "Cafe workspace",
    accessLabel: "Staff access",
    canSelectCafe: false,
    readOnly: false,
  },

  Cashier: {
    heading: (user) => `Welcome, ${getFirstName(user.name)}.`,
    description: "Your workspace is scoped to your counter.",
    workspaceTitle: "Counter workspace",
    accessLabel: "Staff access",
    canSelectCafe: false,
    readOnly: false,
  },

  Barista: {
    heading: () => "Bar station is ready.",
    description: "This screen is signed in for service.",
    workspaceTitle: "Bar workspace",
    accessLabel: "Station access",
    canSelectCafe: false,
    readOnly: false,
  },

  Kitchen: {
    heading: () => "Kitchen station is ready.",
    description: "This screen is signed in for service.",
    workspaceTitle: "Kitchen workspace",
    accessLabel: "Station access",
    canSelectCafe: false,
    readOnly: false,
  },

  "Head Barista": {
    heading: (user) => `Welcome, ${user.name}.`.replace(/\.\.$/, "."),
    description: "Your workspace connects all five cafes.",
    workspaceTitle: "Cafe workspace",
    accessLabel: "Staff access",
    canSelectCafe: true,
    readOnly: false,
  },

  Viewer: {
    heading: (user) => `Welcome, Ms. ${user.name.trim().split(/\s+/).pop()}.`,
    description: "You have read-only access across all five cafes.",
    workspaceTitle: "Accounts workspace",
    accessLabel: "Staff access",
    canSelectCafe: true,
    readOnly: true,
  },
};
