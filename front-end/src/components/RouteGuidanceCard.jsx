export default function RouteGuidanceCard({routeGuidance }) {
    return (
        <div className="card route-guidance-card">
            <h3>Step-free route</h3>

            {Array.isArray(routeGuidance) ? (
                <ul>
                    {routeGuidance.map((guidance, index) => (
                        <li key={index}>{guidance}</li>
                    ))}
                </ul>
            ) : routeGuidance ? (
                <p>{routeGuidance}</p> 
            ) : (
                <ul>
                    <li>No alternative route guidance available at this time.</li>
                    <li>Please contact the Campus Security & Access Team for assistance with alternative access routes.</li>
                    <li>In case of emergency, please use the Evacuation chair near the stairs to descend.</li>
                </ul>
            )}
        </div>
    );
}