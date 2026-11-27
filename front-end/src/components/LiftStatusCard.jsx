export default function LiftStatusCard({ lift }) {
  return (
    <div className="lift-status-card">
      <h3>{lift.name}</h3>
      <p>Status: {lift.status}</p>
      <p>Floor: {lift.floor}</p>
    </div>
  );
}