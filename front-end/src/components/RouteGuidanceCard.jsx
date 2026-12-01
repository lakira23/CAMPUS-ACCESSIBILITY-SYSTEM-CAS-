export default function RouteGuidanceCard({ routeGuidance }) {
    return (
        <div className="card route-guidance-card">
            <h3>Alternative Route Guidance</h3>
            <p>{routeGuidance}</p>
        </div>
    );
}