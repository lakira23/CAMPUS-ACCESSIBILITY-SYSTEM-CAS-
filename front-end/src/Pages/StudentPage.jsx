import HeaderNav from      '../components/HeaderNav';
import'../App.css';

function StudentPage() {
  return (
    <div className="app-container">
      <HeaderNav title="Campus Accessibility System" pilotName="Howell Building Pilot" />
      <main className="main-content">
        <h1>Check the lift before you travel</h1>
        <p>Latest recorded status for the Howell Buildings.</p>
      </main>
    </div>
  );
}

export default StudentPage;