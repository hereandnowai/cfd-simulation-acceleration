
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import NewSimulation from './components/NewSimulation';
import ResultsView from './components/ResultsView';
import { View, SimulationResult } from './types';
import { MOCK_RESULT_DATA } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [selectedResult, setSelectedResult] = useState<SimulationResult | null>(null);

  const handleNavigateToNewSimulation = useCallback(() => {
    setCurrentView(View.NEW_SIMULATION);
  }, []);
  
  const handleRunSimulation = useCallback(() => {
    setSelectedResult(MOCK_RESULT_DATA);
    setCurrentView(View.RESULTS);
  }, []);

  const handleViewResults = useCallback((resultId: string) => {
    // In a real app, you would fetch the result based on the ID
    console.log(resultId);
    setSelectedResult(MOCK_RESULT_DATA);
    setCurrentView(View.RESULTS);
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setCurrentView(View.DASHBOARD);
    setSelectedResult(null);
  }, []);

  const renderContent = () => {
    switch (currentView) {
      case View.NEW_SIMULATION:
        return <NewSimulation onRunSimulation={handleRunSimulation} onBack={handleBackToDashboard}/>;
      case View.RESULTS:
        return selectedResult && <ResultsView result={selectedResult} onBack={handleBackToDashboard} />;
      case View.DASHBOARD:
      default:
        return <Dashboard onViewResults={handleViewResults} onNewSimulation={handleNavigateToNewSimulation} />;
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white flex flex-col">
      <Header onLogoClick={handleBackToDashboard}/>
      <main className="flex-grow container mx-auto px-4 py-8">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
