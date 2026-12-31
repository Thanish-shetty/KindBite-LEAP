export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Not set";
export const toInputDateTime = (value) =>
  value ? new Date(value).toISOString().slice(0, 16) : "";
