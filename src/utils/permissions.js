import { ROLE_PERMISSIONS } from "../constants/permissions";

export const canAccess = (role, permission) => {
  if (!role) return false;

  const permissions = ROLE_PERMISSIONS[role] || [];
  return permissions.includes(permission);
};
