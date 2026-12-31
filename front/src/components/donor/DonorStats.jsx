import { BadgeCheck, Box, Clock3, Heart } from "lucide-react";
export default function DonorStats({ stats = {} }) {
  const items = [
    ["Donations shared", stats.totalDonations || 0, Heart],
    ["Ready for pickup", stats.availableDonations || 0, Box],
    ["In good hands", stats.assignedDonations || 0, Clock3],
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
