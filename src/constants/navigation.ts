import {
  ShieldCheck,
  ShoppingCart,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { ROUTE_PATHS, PROTECTED_ROUTES_CONFIG } from "./routes";
import { UserRole } from "@/types";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  roles: UserRole[];
  group: string; // Group title for the sidebar
}

export const NAVIGATION_CONFIG: NavItem[] = [
  {
    to: ROUTE_PATHS.ADMIN,
    label: "Admin",
    icon: ShieldCheck,
    roles: PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.ADMIN],
    group: "Dashboards",
  },
  {
    to: ROUTE_PATHS.PROVIDER,
    label: "Provider",
    icon: Wrench,
    roles: PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.PROVIDER],
    group: "Dashboards",
  },
  {
    to: ROUTE_PATHS.CUSTOMER,
    label: "Customer",
    icon: ShoppingCart,
    roles: PROTECTED_ROUTES_CONFIG[ROUTE_PATHS.CUSTOMER],
    group: "Dashboards",
  },
  // --- Example of another group ---
  // {
  //   to: "/settings",
  //   label: "Settings",
  //   icon: Settings,
  //   roles: [UserRole.ADMIN, UserRole.PROVIDER, UserRole.CUSTOMER],
  //   group: "Account",
  // },
];
