export const CATEGORIES = ["food", "clothes", "essentials", "other"];
export const STATUS_LABELS = {
  available: "Available",
  assigned: "Assigned",
  collected: "Collected",
  delivered: "Delivered",
  cancelled: "Cancelled",
  expired: "Expired",
};
export const roleHome = (role) => (role === "donor" ? "/donor" : "/volunteer");
