import { ArrowUpRight, MapPin, Package } from "lucide-react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import { formatDate } from "../../utils/dateUtils";
export default function DonationCard({ donation, role = "donor", onClaim }) {
  const id = donation._id || donation.id;
  return (
    <article className="donation-card">
      <div className="donation-photo">
        {donation.image ? <img src={donation.image} alt="" /> : <span>🥬</span>}
        <StatusBadge status={donation.status} />
      </div>
      <div className="donation-info">
        <div className="card-meta">
          <span>{donation.category}</span>
          <span>·</span>
          <span>{formatDate(donation.pickupDate)}</span>
        </div>
        <h3>{donation.title}</h3>
        <p className="clamp">{donation.description}</p>
        <div className="card-foot">
          <span>
            <Package size={15} /> {donation.quantity} items
          </span>
          <span>
            <MapPin size={15} /> {donation.pickupAddress}
          </span>
        </div>
        <div className="card-actions">
          {role === "volunteer" && donation.status === "available" ? (
            <button className="text-action" onClick={() => onClaim?.(id)}>
              Claim donation <ArrowUpRight size={15} />
            </button>
          ) : (
            <Link className="text-action" to={`/${role}/donations/${id}`}>
              View details <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
