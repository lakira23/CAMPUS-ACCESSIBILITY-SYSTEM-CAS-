import { useState } from 'react';

export default function LiftStatusCard({
  liftLocation,
  liftName,
  status,
  lastUpdated,
  staffNote,
  isFlagged

}) {
    const safeStatus = status || 'Unknown';
    const statusBadge = safeStatus.toLowerCase();

    const [isRetrying, setIsRetrying] = useState(false);

    const handleTryAgain = () => {
    setIsRetrying(true);
    setTimeout(() => {
      setIsRetrying(false);
    }, 10000);
  };

  const StatusIcon = {
    available: {
      link: 'https://cdn-icons-png.flaticon.com/128/14090/14090371.png',
      title: 'success icons',
    },

    unavailable: {
      link: 'https://cdn-icons-png.flaticon.com/128/1828/1828843.png',
      title: 'delete icons',
    },

    unknown: {
      link: 'https://cdn-icons-png.flaticon.com/128/471/471664.png',
      title: 'question icons',
    },
  }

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


      <span className={"card status-badge " + statusBadge}>

        <img
          src={StatusIcon[statusBadge]?.link || StatusIcon.unknown.link}
          alt={StatusIcon[statusBadge]?.title || StatusIcon.unknown.title}
          className="status-icon"
        /> 

        {safeStatus}

      </span>


      <p>
        <strong>Last updated:</strong> {lastUpdated || 'No recent timestamp recorded'}
      </p>

      <p className="staff-note">{staffNote}</p>

      {isFlagged && (
      <div className="card flagged-badge">
          Lift flagged as broken. Exercise caution and report any issues to staff.
        </div>
      )}

      {statusBadge === 'unknown' && (
        
       <button
        type="button"
        className="try-again-button"
        disabled={isFlagged}
        onClick=
        {handleTryAgain}>
        {isRetrying ? 'Loading...' 
        : 'Try Again>'}
      </button>
      )}
    </section>
  );
}