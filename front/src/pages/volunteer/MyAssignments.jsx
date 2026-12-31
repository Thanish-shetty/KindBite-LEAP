import { useEffect, useState } from "react";
import { ArrowRight, ListChecks } from "lucide-react";
import { Link } from "react-router-dom";
import { donationService } from "../../services/donationService";
import AssignmentCard from "../../components/volunteer/AssignmentCard";
export default function MyAssignments() {
  const [items, setItems] = useState([]);
  useEffect(() => setItems(donationService.assignments()), []);
  function update(updated) {
    setItems((current) =>
      current.map((item) => (item._id === updated._id ? updated : item)),
    );
  }
  const active = items.filter((item) =>
    ["assigned", "collected"].includes(item.status),
  );
  const complete = items.filter((item) => item.status === "delivered");
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">YOUR GOOD IN PROGRESS</span>
        <h1>My assignments</h1>
        <p>Help each donation make it through pickup and delivery.</p>
      </div>
      {active.length ? (
        <div className="assignment-list">
          {active.map((item) => (
            <AssignmentCard key={item._id} donation={item} onChange={update} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span>🌼</span>
          <h3>No active assignments</h3>
          <p>
            Claim an available donation and it will appear here with its pickup
            details.
          </p>
          <Link className="button button-primary" to="/volunteer/available">
            Find a donation <ArrowRight size={16} />
          </Link>
        </div>
      )}
      {complete.length > 0 && (
        <section className="section-block">
          <div className="section-title-row">
            <div>
              <span className="eyebrow">A GOOD TURN, DONE</span>
              <h2>Delivered donations</h2>
            </div>
          </div>
          <div className="assignment-list">
            {complete.map((item) => (
              <AssignmentCard
                key={item._id}
                donation={item}
                onChange={update}
              />
            ))}
          </div>
        </section>
      )}
      <div className="notice-card assignment-note">
        <span className="notice-icon">
          <ListChecks />
        </span>
        <div>
          <h3>Assignment history is stored on this device</h3>
          <p>
            The backend does not provide a “my assignments” endpoint. Donations
            you claim in this browser are saved from the real claim response so
            you can update their status here. Assignments claimed elsewhere or
            before using this app cannot be listed.
          </p>
        </div>
      </div>
    </>
  );
}
