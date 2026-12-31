import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DonationForm from "../../components/donor/DonationForm";
import Loader from "../../components/common/Loader";
import { donationService } from "../../services/donationService";
import { errorMessage } from "../../api/axios";
import { toInputDateTime } from "../../utils/dateUtils";
export default function EditDonation() {
  const { id } = useParams();
  const nav = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    donationService
      .get(id)
      .then((d) =>
        setItem({
          ...d,
          pickupDate: toInputDateTime(d.pickupDate),
          expiryDate: toInputDateTime(d.expiryDate),
        }),
      )
      .catch((e) => setError(errorMessage(e)));
  }, [id]);
  async function submit(values) {
    setSaving(true);
    try {
      await donationService.update(id, values);
      nav(`/donor/donations/${id}`);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setSaving(false);
    }
  }
  return (
    <>
      <Link className="back-link" to={`/donor/donations/${id}`}>
        <ArrowLeft size={16} /> Donation details
      </Link>
      <div className="page-heading">
        <span className="eyebrow">MAKE AN UPDATE</span>
        <h1>Edit donation</h1>
        <p>Keep pickup details accurate for your volunteer.</p>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {item ? (
        <DonationForm initial={item} edit onSubmit={submit} saving={saving} />
      ) : (
        !error && <Loader />
      )}
    </>
  );
}
