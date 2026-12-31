export const validateDonation = (values, image, isEdit = false) => {
  const errors = {};
  ["title", "description", "category", "pickupAddress", "pickupDate"].forEach(
    (key) => {
      if (!String(values[key] || "").trim())
        errors[key] = "This field is required.";
    },
  );
  if (!Number(values.quantity) || Number(values.quantity) < 1)
    errors.quantity = "Enter a quantity of at least 1.";
  if (values.category === "food" && !values.expiryDate)
    errors.expiryDate = "Food donations need an expiry date.";
  if (!isEdit && !image) errors.image = "Please add a photo.";
  return errors;
};
