export default function ReportBrokenLiftCard({OnOpenModal, isFlagged}) {
    return (
        <section className="card report-broken-lift-card">
            <h3>Found a broken lift?</h3>
            <p>
                <ul>
                    <li>Flag an outage staff has not recorded yet.</li>
                    <li>The status will be remain flagged until it is confirmed.</li>
                </ul>
            </p>

            <button 

            type="button"
            className="report-broken-lift-button"
            onClick={OnOpenModal}
            disabled={isFlagged}

            >
                {isFlagged ? 
                
                "Lift Already Flagged" 

                : "Report Broken Lift"
                }

            </button>
        
        </section>
    );
}