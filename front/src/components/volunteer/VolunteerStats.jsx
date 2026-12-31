import { BadgeCheck, Box, HandHeart, Truck } from "lucide-react";
export default function VolunteerStats({ stats = {} }) {
  const items = [
    ["Available nearby", "—", Box],
    ["Pickups to make", stats.pendingPickups || 0, HandHeart],
    ["Ready to deliver", stats.pendingDeliveries || 0, Truck],
    ["Delivered", stats.deliveredDonations || 0, BadgeCheck],
  ];
  return (
    <div className="stats-grid">
      {items.map(([label, value, Icon]) => (
        <div className="stat-card" key={label}>
          <span className="stat-icon">
            <Icon size={19} />
          </span>
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
