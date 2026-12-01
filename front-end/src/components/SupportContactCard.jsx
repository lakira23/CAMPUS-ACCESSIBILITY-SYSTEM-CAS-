export default function SupportContactCard({ contact, number, status }) {
    const safeStatus = status || 'Unknown';
    const statusBadge = safeStatus.toLowerCase();
    
    return (
        <div className="card support-contact-card">
            <h3>Need Help?</h3>
            <p>{contact}</p>

            <a href={`tel:${(number || '01895266943')}`}
                className= {"contact-call-button " + statusBadge}
                aria-label={`Call ${contact || 'Campus Security & Access Team'} on ${number || '01895 266943'}`}
            >
                <img
                    src="https://cdn-icons-png.flaticon.com/128/3059/3059561.png"
                    alt="Phone icon"
                    className="phone-icon"
                />
                <span>Call {number || '01895 266943'}</span>
            </a>


        </div>
    );
}