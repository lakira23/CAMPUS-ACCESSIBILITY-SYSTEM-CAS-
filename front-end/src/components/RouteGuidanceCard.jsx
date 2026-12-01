export default function RouteGuidanceCard({ routeGuidance }) {
    return (
        <div className="card route-guidance-card">
            <h3>Step-free route</h3>
            <p>{routeGuidance}</p>
        </div>
    );
}