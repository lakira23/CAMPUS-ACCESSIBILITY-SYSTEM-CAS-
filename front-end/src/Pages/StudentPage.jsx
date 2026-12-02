import { useState } from 'react';
import HeaderNav from '../components/HeaderNav';
import LiftStatusCard from '../components/LiftStatusCard';
import '../App.css';
import RouteGuidanceCard from '../components/RouteGuidanceCard';
import SupportContactCard from '../components/SupportContactCard';
import ReportBrokenLiftCard from '../components/ReportBrokenLiftCard';
import Footer from '../components/Footer';
import ReportOutageModal from '../components/ReportOutageModal';
import DemoStateSelector from '../components/DemoStateSelector';

const SAMPLE_LIFT_STATES = {
  available: {
    liftLocation: 'Howell Building main Lift',
    liftName: 'HOWELL-LIFT-01',
    status: 'Available',
    lastUpdated: 'Today, 09:15 AM',
    staffNote: 'Recorded as working by building staff. No issues reported.',
    routeGuidance: 'The main lift is fully operational and can be used to access all floors of the Howell Building.',
    supportContact: 'Campus Security & Access Team',
    supportnumber: '01895 266943',
  },
  unavailable: {
    liftLocation: 'Howell Building main Lift',
    liftName: 'HOWELL-LIFT-01',
    status: 'Unavailable',
    lastUpdated: 'Yesterday, 10:40 AM',
    staffNote: 'Out of service for scheduled engineer maintenance.',
    routeGuidance: [
      'Please contact the Campus Security & Access Team for assistance with alternative access routes.'
      , 'In case of emergency, please use the Evacuation chair near the stairs to descend'], //need to comfirm the alternative route
    supportContact: 'Campus Security & Access Team',
    supportnumber: '01895 266943',
  },
  unknown: {
    liftLocation: 'Howell Building main Lift',
    liftName: 'HOWELL-LIFT-01',
    status: null, // Left as  missing to test safe fallback to "Unknown"
    lastUpdated: null,
    staffNote: '',
    routeGuidance: '', // Left empty to test fallback message
    supportContact: 'Campus Security & Access Team',
    supportnumber: '01895 266943',
  },
};



function StudentPage() {
  const [selectedDemoState, setSelectedDemoState] = useState('available');
  const liftState = SAMPLE_LIFT_STATES[selectedDemoState];

  const [isLiftFlagged, setIsLiftFlagged] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const [isMobileView, setIsMobileView] = useState(window.innerWidth < 768);


  return (
    <div className="app-container">
      <div className={isMobileView ? 'app-container mobile-view' : 'app-container'}>
        <DemoStateSelector
          selectedDemoState={selectedDemoState}
          setSelectedDemoState={setSelectedDemoState}
          isMobileView={isMobileView}
          setIsMobileView={setIsMobileView}
        />
      

      <HeaderNav
        title="Campus Accessibility System"
        pilotName="Howell Building Pilot"
      />

      <main className="main-content">
        <h1>Check the lift before you travel</h1>
        <p>Latest recorded status for the Howell Buildings.</p>

        <div className="cards-container">
          <LiftStatusCard
            liftLocation={liftState.liftLocation}
            liftName={liftState.liftName}
            status={liftState.status}
            lastUpdated={liftState.lastUpdated}
            staffNote={liftState.staffNote}
            isFlagged={isLiftFlagged}
          />

          <div className="Right-hand-cards">
            <RouteGuidanceCard
              routeGuidance={liftState.routeGuidance}
            />

            <SupportContactCard
              contact={liftState.supportContact}
              number={liftState.supportnumber}
              status={liftState.status}
            />

            <ReportBrokenLiftCard
              OnOpenModal={() => setIsReportModalOpen(true)}
              isFlagged={isLiftFlagged}
            />

          </div>
        </div>
      </main>

      <ReportOutageModal
        isOpenModal={isReportModalOpen}
        location={liftState.liftLocation}
        liftName={liftState.liftName}
        OnSubmit={() => {
          setIsLiftFlagged(true);
          setIsReportModalOpen(false);
        }}
        OnCancel={() => setIsReportModalOpen(false)}
      />

      <Footer />
    </div>
    </div>
  );
}

export default StudentPage;