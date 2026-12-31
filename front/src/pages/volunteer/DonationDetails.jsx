import { Link } from "react-router-dom";
export default function VolunteerDonationDetails() {
  return (
    <section className="content-page">
      <span className="eyebrow">DONATION DETAILS</span>
      <h1>Details aren’t available here yet.</h1>
      <p className="lead">
        The backend currently limits donation detail lookup to donors. You can
        review the pickup information before claiming a donation in the
        available donations list.
      </p>
      <Link className="button button-primary" to="/volunteer/available">
        Browse available donations
      </Link>
    </section>
  );
}
