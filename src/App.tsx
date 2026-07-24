import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Global Styles
import './App.css';

// Components
import { BackgroundParticles } from './components/BackgroundParticles';
import { FloatingAIInsights } from './components/FloatingAIInsights';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';

// Portals
import { CitizenDashboard } from './components/dashboards/CitizenDashboard';
import { OfficialDashboard } from './components/dashboards/OfficialDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';

type ViewState = 'landing' | 'login' | 'dashboard';
type UserRole = 'citizen' | 'official' | 'admin';

function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [role, setRole] = useState<UserRole | null>(null);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setView('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
    setRole(null);
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden selection:bg-neon-cyan/30 selection:text-white">
      {/* Background Particles Layer (Only show on dark templates, hidden or styled for citizen portal in dashboard) */}
      {!(view === 'dashboard' && role === 'citizen') && <BackgroundParticles />}

      {/* Global Toast Insights (Only show on Official and Admin dashboard, not Citizen) */}
      {view === 'dashboard' && role !== 'citizen' && <FloatingAIInsights />}

      {/* View routing with Framer Motion transitions */}
      <AnimatePresence mode="wait">
        {view === 'landing' && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <LandingPage onExplore={() => setView('login')} />
          </motion.div>
        )}

        {view === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="w-full"
          >
            <LoginPage
              onBack={() => setView('landing')}
              onLogin={handleLogin}
            />
          </motion.div>
        )}

        {view === 'dashboard' && role && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {role === 'citizen' && <CitizenDashboard onLogout={handleLogout} />}
            {role === 'official' && <OfficialDashboard onLogout={handleLogout} />}
            {role === 'admin' && <AdminDashboard onLogout={handleLogout} />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
