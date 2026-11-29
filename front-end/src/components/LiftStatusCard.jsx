
export default function LiftStatusCard({
  liftLocation,
  liftName,
  status,
  lastUpdated,
  staffNote,
}) {
  const safeStatus = status || 'Unknown';
  const statusBadge = safeStatus.toLowerCase();
  

  return (
    <section className={"card lift-status-card " + statusBadge}>
      <h2>{liftLocation}</h2>

      <p className="lift-id">{liftName}</p>

      <div className="lift-image-container">
        <img
        src="/image.png" 
        alt="Image of the Main Howell Building Lift" 
        className="lift-image"
        />
        </div>
      <span className= {"card status-badge " + statusBadge}>{safeStatus}</span>
      
      
      <p>
        <strong>Last updated:</strong> {lastUpdated || 'No recent timestamp recorded'}
      </p>

      <p className="staff-note">{staffNote}</p>
    </section>
  );
}