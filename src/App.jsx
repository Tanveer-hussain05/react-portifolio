import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import Loader from './components/ui/Loader';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate initial loading time (2.5 seconds)
    const timer = setTimeout(() => {
      setFadeOut(true);
      // Remove loader after fade transition completes
      setTimeout(() => setLoading(false), 500);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader fadeOut={fadeOut} />;
  }

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
};

export default App;
