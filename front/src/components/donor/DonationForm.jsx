import { useState } from "react";
import { ImagePlus } from "lucide-react";
import Button from "../common/Button";
import { CATEGORIES } from "../../utils/constants";
import { validateDonation } from "../../utils/validators";
export default function DonationForm({
  initial = {},
  onSubmit,
  saving = false,
  edit = false,
}) {
  const [values, setValues] = useState({
    title: "",
    description: "",
    category: "food",
    quantity: "",
    pickupAddress: "",
    pickupDate: "",
    expiryDate: "",
    ...initial,
  });
  const [image, setImage] = useState(null);
  const [errors, setErrors] = useState({});
  const change = (e) =>
    setValues({ ...values, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    const next = validateDonation(values, image, edit);
    setErrors(next);
    if (!Object.keys(next).length) await onSubmit(values, image);
  }
  const field = (name, label, type = "text", extra = {}) => (
    <label className="field" key={name}>
      {label}
      <input
        name={name}
        type={type}
        value={values[name] || ""}
        onChange={change}
        {...extra}
      />
      {errors[name] && <small className="field-error">{errors[name]}</small>}
    </label>
  );
  return (
    <form className="form-card donation-form" onSubmit={submit}>
      <div className="form-grid">
        <label className="field">
          What are you sharing?
          <input
            name="title"
            placeholder="e.g. Fresh seasonal vegetables"
            value={values.title}
            onChange={change}
          />
          {errors.title && (
            <small className="field-error">{errors.title}</small>
          )}
        </label>
        <label className="field">
          Category
          <select name="category" value={values.category} onChange={change}>
            {CATEGORIES.map((c) => (
              <option value={c} key={c}>
                {c[0].toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className="field field-wide">
          A little more about it
          <textarea
            name="description"
            rows="4"
            placeholder="Tell volunteers what’s included…"
            value={values.description}
            onChange={change}
          />
          {errors.description && (
            <small className="field-error">{errors.description}</small>
          )}
        </label>
        {field("quantity", "Quantity (items)", "number", { min: 1 })}
        {field("pickupAddress", "Pickup address")}
        {field("pickupDate", "Pickup date and time", "datetime-local")}
        {values.category === "food" &&
          field("expiryDate", "Food expiry date", "datetime-local")}
        <label className="field field-wide">
          Photo
          <input
            className="file-input"
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files?.[0] || null)}
          />
          <span className="upload-box">
            <ImagePlus size={19} />
            {image?.name ||
              (initial.image && edit
                ? "Choose a new photo (optional)"
                : "Add a clear photo of your donation")}
          </span>
          {errors.image && (
            <small className="field-error">{errors.image}</small>
          )}
        </label>
      </div>
      <div className="form-submit">
        <span className="muted">
          A volunteer will coordinate pickup with you.
        </span>
        <Button disabled={saving}>
          {saving ? "Saving…" : edit ? "Save changes" : "Share donation"}
        </Button>
      </div>
    </form>
  );
}
