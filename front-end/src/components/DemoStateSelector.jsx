export default function DemoStateSelector({
    selectedDemoState,
    setSelectedDemoState,
    isMobileView,
    setIsMobileView,
}) {
    return (
        <div className="demo-state-selector">
            <div className="demo-state-group">
                <span>Select Lift State for Demo:</span>

                <button
                    type="button"
                    className={selectedDemoState === 'available' ? 'active' : ''}
                    onClick={() => setSelectedDemoState('available')}>
                    Show Available
                </button>

                <button
                    type="button"
                    className={selectedDemoState === 'unavailable' ? 'active' : ''}
                    onClick={() => setSelectedDemoState('unavailable')}>
                    Show Unavailable
                </button>

                <button
                    type="button"
                    className={selectedDemoState === 'unknown' ? 'active' : ''}
                    onClick={() => setSelectedDemoState('unknown')}>
                    Show Unknown
                </button>
            </div>

            <div className="demo-view-group">
                <button
                    type="button"
                    className="toggle-view-button"
                    onClick={() => setIsMobileView((prev) => !prev)}
                >
                    {isMobileView ? 'Switch to Desktop' : 'Switch to Mobile'}
                </button>
            </div>
        </div>
    );
}