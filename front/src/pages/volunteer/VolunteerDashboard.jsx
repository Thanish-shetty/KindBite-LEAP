import { useEffect, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { dashboardService } from "../../services/dashboardService";
import { donationService } from "../../services/donationService";
import { errorMessage } from "../../api/axios";
import VolunteerStats from "../../components/volunteer/VolunteerStats";
import DonationCard from "../../components/common/DonationCard";
import Loader from "../../components/common/Loader";
export default function VolunteerDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [available, setAvailable] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([dashboardService.volunteer(), donationService.available()])
      .then(([s, d]) => {
        setStats(s);
        setAvailable(d.slice(0, 3));
      })
      .catch((e) => setError(errorMessage(e)));
  }, []);
  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">
            <Sparkles size={15} /> THANKS FOR SHOWING UP
          </span>
          <h1>Hi, {user?.username}.</h1>
          <p>A little of your time can make a big difference nearby.</p>
        </div>
        <Link className="button button-primary" to="/volunteer/available">
          <Search size={17} /> Find a donation
        </Link>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {stats ? (
        <VolunteerStats stats={stats} />
      ) : (
        <Loader label="Gathering your impact…" />
      )}
      <section className="section-block">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">READY FOR A HELPFUL HAND</span>
            <h2>Available nearby</h2>
          </div>
          <Link className="inline-link" to="/volunteer/available">
            Browse all <ArrowRight size={15} />
          </Link>
        </div>
        {available.length ? (
          <div className="donation-grid">
            {available.map((d) => (
              <DonationCard
                key={d._id}
                donation={d}
                role="volunteer"
                onClaim={async (id) => {
                  try {
                    await donationService.claim(id);
                    setAvailable(available.filter((x) => x._id !== id));
                  } catch (e) {
                    setError(errorMessage(e));
                  }
                }}
              />
            ))}
          </div>
        ) : (
          stats && (
            <div className="empty-state">
              <span>🌻</span>
              <h3>Nothing waiting just now</h3>
              <p>Check back soon to find a donation that needs a ride.</p>
            </div>
          )
        )}
      </section>
    </>
  );
}
