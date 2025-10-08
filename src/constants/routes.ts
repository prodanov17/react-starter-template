import { UserRole } from "@/types";

export const ROUTE_PATHS = {
  LOGIN: "/login",
  ADMIN: "/admin",
  PROVIDER: "/provider",
  CUSTOMER: "/customer",
  UNAUTHORIZED: "/unauthorized",
};

export const PROTECTED_ROUTES_CONFIG = {
  [ROUTE_PATHS.ADMIN]: [UserRole.ADMIN],
  [ROUTE_PATHS.PROVIDER]: [UserRole.ADMIN, UserRole.PROVIDER],
  [ROUTE_PATHS.CUSTOMER]: [UserRole.ADMIN, UserRole.CUSTOMER],
};
