import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import DashboardOverview from './components/DashboardOverview';
import FinancePanel from './components/FinancePanel';
import HabitTracker from './components/HabitTracker';
import IntegrationSettings from './components/IntegrationSettings';
import ModeController from './components/ModeController';
import StartupWarRoom from './components/StartupWarRoom';
import WorkPanel from './components/WorkPanel';
import ProjectsPanel from './components/ProjectsPanel';
import CalendarView from './components/CalendarView';
import LearningCenter from './components/LearningCenter';
import { SystemState, SystemMode, DistressLevel } from './types';
import { INITIAL_SYSTEM_STATE } from './constants';
import { loadWebhooks } from './services/integrationService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [systemState, setSystemState] = useState<SystemState>(INITIAL_SYSTEM_STATE);

  // Load webhooks configuration on startup
  useEffect(() => {
    const savedWebhooks = loadWebhooks();
    if (savedWebhooks) {
      setSystemState(prev => ({ ...prev, webhooks: savedWebhooks }));
    }
  }, []);

  const updateSystemState = (updates: Partial<SystemState>) => {
    setSystemState(prev => ({ ...prev, ...updates }));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
            <>
                <DashboardOverview />
                <ModeController currentState={systemState} onUpdateState={updateSystemState} />
            </>
        );
      case 'finance': return <FinancePanel />;
      case 'habits': return <HabitTracker />;
      case 'startup': return <StartupWarRoom />;
      case 'work': return <WorkPanel />;
      case 'projects': return <ProjectsPanel />;
      case 'calendar': return <CalendarView />;
      case 'learning': return <LearningCenter />;
      case 'settings': return <IntegrationSettings />;
      default: return <DashboardOverview />;
    }
  };

  return (
    <Layout 
        activeTab={activeTab} 
        onTabChange={setActiveTab}
        systemState={systemState}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;