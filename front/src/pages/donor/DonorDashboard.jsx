import { useEffect, useState } from "react";
import { ArrowRight, Plus, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { dashboardService } from "../../services/dashboardService";
import { donationService } from "../../services/donationService";
import useAuth from "../../hooks/useAuth";
import { errorMessage } from "../../api/axios";
import DonorStats from "../../components/donor/DonorStats";
import DonationCard from "../../components/common/DonationCard";
import Loader from "../../components/common/Loader";
export default function DonorDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([dashboardService.donor(), donationService.mine()])
      .then(([s, d]) => {
        setStats(s);
        setRecent(d.slice(0, 3));
      })
      .catch((e) => setError(errorMessage(e)));
  }, []);
  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">
            <Sparkles size={15} /> YOUR KINDNESS IN MOTION
          </span>
          <h1>Good morning, {user?.username}.</h1>
          <p>Here’s the good you’ve put into the world so far.</p>
        </div>
        <Link className="button button-primary" to="/donor/create">
          <Plus size={17} /> Share a donation
        </Link>
      </div>
      {error && <div className="alert-error">{error}</div>}
      {stats ? (
        <DonorStats stats={stats} />
      ) : (
        <Loader label="Gathering your impact…" />
      )}
      <section className="section-block">
        <div className="section-title-row">
          <div>
            <span className="eyebrow">RECENT ACTIVITY</span>
            <h2>Your latest shares</h2>
          </div>
          <Link className="inline-link" to="/donor/donations">
            All donations <ArrowRight size={15} />
          </Link>
        </div>
        {recent.length ? (
          <div className="donation-grid">
            {recent.map((d) => (
              <DonationCard key={d._id} donation={d} />
            ))}
          </div>
        ) : (
          stats && (
            <div className="empty-state">
              <span>🌱</span>
              <h3>Your first share starts here.</h3>
              <p>Post a donation and let a neighbor take it from there.</p>
              <Link className="button button-primary" to="/donor/create">
                Create a donation
              </Link>
            </div>
          )
        )}
      </section>
    </>
  );
}
