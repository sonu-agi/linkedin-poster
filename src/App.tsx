import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sidebar } from './layout/Sidebar';
import { Dashboard } from './views/Dashboard';
import { Creator } from './views/Creator';
import { Scheduler } from './views/Scheduler';
import './index.css';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="app-container">
      <Sidebar onNavigate={setCurrentView} currentView={currentView} />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            style={{ width: '100%' }}
          >
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'creator' && <Creator />}
            {currentView === 'scheduler' && <Scheduler />}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
