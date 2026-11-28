import React, { useState } from 'react';
import { AlertTriangle, X, HeartPulse, ChevronRight } from 'lucide-react';

const SystemBanner = () => {

  const alerts = [
    {
      type: 'emergency',
      title: 'Emergency Blood Alert!',
      message: 'O Negative blood is urgently required at City Hospital.',
      button: 'Find Donors'
    },
    {
      type: 'info',
      title: 'Blood Donation Camp',
      message: 'A new blood donation camp is scheduled this Sunday.',
      button: 'View Camps'
    },
    {
      type: 'success',
      title: 'Donation Update',
      message: 'Thank you to all our registered donors for saving lives!',
      button: 'Explore'
    }
  ];

  const [currentAlert, setCurrentAlert] = useState(0);
  const [visible, setVisible] = useState(true);

  const alert = alerts[currentAlert];

  const showNextAlert = () => {
    setCurrentAlert((prev) => (prev + 1) % alerts.length);
    setVisible(true);
  };

  if (!visible) return null;

  return (
    <div className={`system-banner ${alert.type}`}>

      <div className="banner-icon">
        {alert.type === 'emergency'
          ? <AlertTriangle size={24} />
          : <HeartPulse size={24} />
        }
      </div>

      <div className="banner-content">
        <h3>{alert.title}</h3>
        <p>{alert.message}</p>
      </div>

      <button
        className="banner-action"
        onClick={showNextAlert}
      >
        {alert.button}
        <ChevronRight size={17} />
      </button>

      <button
        className="banner-close"
        onClick={() => setVisible(false)}
        aria-label="Close alert"
      >
        <X size={19} />
      </button>

    </div>
  );
};

export default SystemBanner;