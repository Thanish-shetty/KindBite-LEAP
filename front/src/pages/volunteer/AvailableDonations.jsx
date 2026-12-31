import { useCallback, useEffect, useState } from "react";
import { Search } from "lucide-react";
import { donationService } from "../../services/donationService";
import DonationCard from "../../components/common/DonationCard";
import Loader from "../../components/common/Loader";
import { errorMessage } from "../../api/axios";
export default function AvailableDonations() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const load = useCallback(
    () =>
      donationService
        .available()
        .then(setItems)
        .catch((e) => setError(errorMessage(e))),
    [],
  );
  useEffect(() => {
    load();
  }, [load]);
  async function claim(id) {
    setError("");
    try {
      await donationService.claim(id);
      setItems(items.filter((d) => d._id !== id));
    } catch (e) {
      setError(errorMessage(e));
    }
  }
  const filtered = items?.filter((d) =>
    `${d.title} ${d.description} ${d.category} ${d.pickupAddress}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  return (
    <>
      <div className="page-heading heading-row">
        <div>
          <span className="eyebrow">A GOOD TURN, CLOSE TO HOME</span>
          <h1>Find a donation</h1>
          <p>Choose a share you can help get where it needs to go.</p>
        </div>
        <label className="search-box">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search donations"
          />
        </label>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {items === null ? (
        <Loader label="Finding available donations…" />
      ) : filtered.length ? (
        <div className="donation-grid">
          {filtered.map((d) => (
            <DonationCard
              key={d._id}
              donation={d}
              role="volunteer"
              onClaim={claim}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🌿</span>
          <h3>
            {items.length
              ? "No matches for that search"
              : "No donations available right now"}
          </h3>
          <p>
            {items.length
              ? "Try a different name or location."
              : "Check back soon. New donations are added by local neighbors."}
          </p>
        </div>
      )}
    </>
  );
}
