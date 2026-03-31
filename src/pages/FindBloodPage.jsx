import FindBlood from '../components/FindBlood';
import Compatibility from '../components/Compatibility';
import ArVrModule from '../components/ArVrModule';

export default function FindBloodPage() {
  return (
    <div style={{ paddingTop: '80px' }}>
      <FindBlood />
      <ArVrModule />
      <Compatibility />
    </div>
  );
}
