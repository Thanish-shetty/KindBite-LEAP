import { useEffect, useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Package,
  Pencil,
  Trash2,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { donationService } from "../../services/donationService";
import { errorMessage } from "../../api/axios";
import { formatDate } from "../../utils/dateUtils";
import StatusBadge from "../../components/common/StatusBadge";
import Loader from "../../components/common/Loader";
export default function DonationDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    donationService
      .get(id)
      .then(setItem)
      .catch((e) => setError(errorMessage(e)));
  }, [id]);
  async function cancel() {
    if (!window.confirm("Cancel this donation?")) return;
    setBusy(true);
    try {
      await donationService.cancel(id);
      setItem({ ...item, status: "cancelled" });
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }
  if (!item && !error) return <Loader />;
  return (
    <>
      <Link className="back-link" to="/donor/donations">
        <ArrowLeft size={16} /> My donations
      </Link>
      {error && <div className="alert-error">{error}</div>}
      {item && (
        <article className="detail-card">
          <div className="detail-cover">
            {item.image && <img src={item.image} alt="" />}
          </div>
          <div className="detail-body">
            <div className="detail-title">
              <div>
                <span className="eyebrow">{item.category} DONATION</span>
                <h1>{item.title}</h1>
              </div>
              <StatusBadge status={item.status} />
            </div>
            <p className="detail-description">{item.description}</p>
            <div className="detail-facts">
              <span>
                <Package /> Quantity <b>{item.quantity}</b>
              </span>
              <span>
                <MapPin /> Pickup <b>{item.pickupAddress}</b>
              </span>
              <span>
                <CalendarDays /> Pickup time{" "}
                <b>{formatDate(item.pickupDate)}</b>
              </span>
              {item.expiryDate && (
                <span>
                  <CalendarDays /> Expires <b>{formatDate(item.expiryDate)}</b>
                </span>
              )}
            </div>
            {item.status === "available" && (
              <div className="detail-actions">
                <Link
                  className="button button-outline"
                  to={`/donor/donations/${id}/edit`}
                >
                  <Pencil size={16} /> Edit donation
                </Link>
                <button
                  className="button button-danger"
                  disabled={busy}
                  onClick={cancel}
                >
                  <Trash2 size={16} />{" "}
                  {busy ? "Cancelling…" : "Cancel donation"}
                </button>
              </div>
            )}
          </div>
        </article>
      )}
    </>
  );
}
