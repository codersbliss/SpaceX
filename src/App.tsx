import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Header } from './components/Header';
import { SearchFilters } from './components/SearchFilters';
import { MissionGrid } from './components/MissionGrid';
import { MissionModal } from './components/MissionModal';
import { LoadingSkeleton } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useApp } from './contexts/AppContext';

const AppContent: React.FC = () => {
  const { state, dispatch, filteredLaunches } = useApp();

  const handleCloseModal = () => {
    dispatch({ type: 'SET_SELECTED_LAUNCH', payload: null });
  };

  const handleRetry = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Header />
      <SearchFilters />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {state.error && (
          <ErrorMessage 
            message={state.error} 
            onRetry={handleRetry}
            className="mb-8"
          />
        )}
        
        {state.loading && <LoadingSkeleton />}
        
        {!state.loading && !state.error && (
          <>
            <div className="mb-6">
              <p className="text-gray-600 dark:text-gray-300">
                Showing {filteredLaunches.length} of {state.launches.length} launches
              </p>
            </div>
            <MissionGrid />
          </>
        )}
      </main>

      {state.selectedLaunch && (
        <MissionModal 
          launch={state.selectedLaunch} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;