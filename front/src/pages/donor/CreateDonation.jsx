import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import DonationForm from "../../components/donor/DonationForm";
import { donationService } from "../../services/donationService";
import { errorMessage } from "../../api/axios";
export default function CreateDonation() {
  const nav = useNavigate();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  async function submit(values, image) {
    setSaving(true);
    setError("");
    try {
      await donationService.create(values, image);
      nav("/donor/donations", {
        state: { notice: "Your donation is ready to find a new home." },
      });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <Link className="back-link" to="/donor">
        <ArrowLeft size={16} /> Dashboard
      </Link>
      <div className="page-heading">
        <span className="eyebrow">PASS IT ALONG</span>
        <h1>Share a donation</h1>
        <p>Tell your neighbors what you have and when it can be picked up.</p>
      </div>
      {error && <div className="alert-error">{error}</div>}
      <DonationForm onSubmit={submit} saving={saving} />
    </>
  );
}
