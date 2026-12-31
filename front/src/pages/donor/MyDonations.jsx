import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { donationService } from "../../services/donationService";
import DonationCard from "../../components/common/DonationCard";
import Loader from "../../components/common/Loader";
import { errorMessage } from "../../api/axios";
export default function MyDonations() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const location = useLocation();
  useEffect(() => {
    donationService
      .mine()
      .then(setItems)
      .catch((e) => setError(errorMessage(e)));
  }, []);
  return (
    <>
      <div className="page-heading heading-row">
        <div>
          <span className="eyebrow">YOUR GENEROSITY, TRACKED</span>
          <h1>My donations</h1>
          <p>See where each share is on its journey.</p>
        </div>
        <Link className="button button-primary" to="/donor/create">
          <Plus size={17} /> New donation
        </Link>
      </div>
      {location.state?.notice && (
        <div className="alert-success">{location.state.notice}</div>
      )}
      {error && <div className="alert-error">{error}</div>}
      {items === null ? (
        <Loader label="Loading your donations…" />
      ) : items.length ? (
        <div className="donation-grid">
          {items.map((d) => (
            <DonationCard key={d._id} donation={d} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🍊</span>
          <h3>No donations yet</h3>
          <p>Share food or essentials with someone in your neighborhood.</p>
          <Link className="button button-primary" to="/donor/create">
            Share your first donation
          </Link>
        </div>
      )}
    </>
  );
}
