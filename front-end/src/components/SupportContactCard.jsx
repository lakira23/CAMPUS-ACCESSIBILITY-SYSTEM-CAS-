export default function SupportContactCard({ contact, number }) {
    return (
        <div className="card support-contact-card">
            <h3>Need Help?</h3>
            <p><strong>{contact}</strong></p>

            <a href={`tel:${(number || '01895266943')}`}
                className="contact-call-button"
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