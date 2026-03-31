import { useEffect } from 'react';
import { useToast } from '../context/ToastContext';

export default function WelcomeToast() {
  const showToast = useToast();

  useEffect(() => {
    const timer = setTimeout(() => {
      showToast('🔔', 'Urgent Request Nearby', 'O+ needed at RML Hospital, 2.3km · Rajesh K.');
    }, 3000);
    return () => clearTimeout(timer);
  }, [showToast]);

  return null;
}
