import { Routes, Route } from 'react-router-dom';
import { OnboardingProvider } from '@/context/OnboardingContext';
import LandingPage from '@/pages/LandingPage';
import CreateTwin from '@/pages/CreateTwin';
import Dashboard from '@/pages/Dashboard';
import ExpertsPage from '@/pages/ExpertsPage';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <OnboardingProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/create-twin" element={<CreateTwin />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/experts" element={<ExpertsPage />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </OnboardingProvider>
  );
}

export default App;
