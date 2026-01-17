export const ROLES = {
  ADMIN: "admin",
  EMPLOYEE: "employee",
  CUSTOMER: "customer"
};

export const PERMISSIONS = {
  /* ===== SALES ===== */
  VIEW_LEADS: "view_leads",
  CREATE_LEADS: "create_leads",
  EDIT_LEADS: "edit_leads",
  DELETE_LEADS: "delete_leads",

  VIEW_CUSTOMERS: "view_customers",
  CREATE_CUSTOMERS: "create_customers",
  EDIT_CUSTOMERS: "edit_customers",
  DELETE_CUSTOMERS: "delete_customers",

  /* ===== FOLLOW UPS ===== */
  VIEW_FOLLOWUPS: "view_followups",
  CREATE_FOLLOWUPS: "create_followups",

  /* ===== OPPORTUNITIES ===== */
  VIEW_OPPORTUNITIES: "view_opportunities",
  CREATE_OPPORTUNITIES: "create_opportunities",

  /* ===== PROPOSALS ===== */
  VIEW_PROPOSALS: "view_proposals",
  CREATE_PROPOSALS: "create_proposals"
};

/* ===== ROLE → PERMISSION MAP ===== */
export const ROLE_PERMISSIONS = {
  admin: Object.values(PERMISSIONS),

  employee: [
    PERMISSIONS.VIEW_LEADS,
    PERMISSIONS.VIEW_CUSTOMERS,
    PERMISSIONS.VIEW_FOLLOWUPS,
    PERMISSIONS.CREATE_FOLLOWUPS,
    PERMISSIONS.VIEW_OPPORTUNITIES,
    PERMISSIONS.VIEW_PROPOSALS
  ],

  customer: [
    PERMISSIONS.VIEW_PROPOSALS
  ]
};
