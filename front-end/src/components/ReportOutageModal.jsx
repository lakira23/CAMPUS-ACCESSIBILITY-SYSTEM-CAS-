export default function ReportOutageModal({
    isOpenModal,
    location,
    liftName,
    OnSubmit,
    OnCancel
}) {

    if (!isOpenModal) {
        return null;
    }
    return (
        <div className="modal-background">
            <div className="modal-content">
                <h2>Report unrecorded outage</h2>
                <p className="modal-text">
                    Found this lift broken before staff updated its status?
                    Confirm the issue below and help update the system
                </p>

                <div className="modal-lift-info">
                    {location}
                    <span className="modal-lift-id">{liftName}</span>
                    <p>Issue: Lift is out of service</p>
                </div>

                <div className="modal-warning-box">
                    <strong>What happens next?</strong>
                    <p>
                        <ul>
                            <li>The lift will remain flagged until staff confirm the outage and update the system.</li>
                            <li>Please exercise caution and report any issues to staff.</li>
                        </ul>
                    </p>
                    <div className="modal-flagged-tag">
                        This Lift has been flagged!
                    </div>
                </div>

                <div className="modal-buttons">
                    <button
                        type="button"
                        className="modal-submit-button"
                        onClick={OnSubmit}
                    >
                        Confirm Outage
                    </button>

                    <button
                        type="button"
                        className="modal-cancel-button"
                        onClick={OnCancel}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    )
}