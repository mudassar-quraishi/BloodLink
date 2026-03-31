import Dashboard from '../components/Dashboard';
import DonorCard from '../components/DonorCard';
import Gamification from '../components/Gamification';
import PersonalizedMedicine from '../components/PersonalizedMedicine';

export default function DashboardPage() {
  return (
    <div style={{ paddingTop: '80px' }}>
      <Dashboard />
      <PersonalizedMedicine />
      <DonorCard />
      <Gamification />
    </div>
  );
}
