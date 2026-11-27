export default function LiftStatusCard({
  liftLocation,
  liftName,
  status,
  lastUpdated,
  staffNote,
}) {
  const safeStatus = status || 'Unknown';
  const badgeClass = `status-badge status-${safeStatus.toLowerCase()}`;

  return (
    <section className="card lift-status-card">
      <h2>{liftLocation}</h2>
      <p className="lift-id">{liftName}</p>
      <span className={badgeClass}>{safeStatus}</span>
      <p>
        <strong>Last updated:</strong> {lastUpdated || 'No recent timestamp recorded'}
      </p>
      {staffNote && <p className="staff-note">{staffNote}</p>}
    </section>
  );
}