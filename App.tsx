
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TopHeroSection from './components/TopHeroSection';
import BlankPage from './components/BlankPage';
import NewTaskPage from './components/NewTaskPage';
import ErrorBoundary from './components/ErrorBoundary';

// Feature flag to toggle between URL-based routing and legacy state-based routing.
// Defaulting to false as per instructions to keep legacy routing active until QA sign-off.
const useUrlRouting = false;

const App: React.FC = () => {
  // --- Legacy State-based Routing ---
  const [currentPage, setCurrentPage] = useState('home');

  // --- New URL-based Routing ---
  const [path, setPath] = useState(window.location.pathname);

  // Effect to handle browser back/forward navigation events for URL routing
  useEffect(() => {
    if (!useUrlRouting) return;

    const handlePopState = () => {
      setPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []); // Run only once on mount

  // Unified navigation function that handles both routing methods
  const navigate = (page: string) => {
    if (useUrlRouting) {
      const newPath = page === 'home' ? '/' : `/${page}`;
      // Prevent pushing the same path multiple times to history
      if (window.location.pathname !== newPath) {
        window.history.pushState({ page: newPath }, '', newPath);
      }
      setPath(newPath); // Update state to trigger re-render
    } else {
      setCurrentPage(page);
    }
  };
  
  const renderContent = () => {
    if (useUrlRouting) {
      // New routing logic based on URL path
      switch (path) {
        case '/':
        case '/home':
          return (
            <ErrorBoundary>
              <TopHeroSection navigate={navigate} />
            </ErrorBoundary>
          );
        case '/maps':
          return (
            <ErrorBoundary>
              <BlankPage />
            </ErrorBoundary>
          );
        case '/newTask':
          return (
            <ErrorBoundary>
              <NewTaskPage />
            </ErrorBoundary>
          );
        default:
          // Fallback for any unknown routes, renders the home page
          return (
            <ErrorBoundary>
              <TopHeroSection navigate={navigate} />
            </ErrorBoundary>
          );
      }
    } else {
      // Legacy rendering logic based on component state
      switch (currentPage) {
        case 'home':
          return <TopHeroSection navigate={navigate} />;
        case 'maps':
          return <BlankPage />;
        case 'newTask':
          return <NewTaskPage />;
        default:
          return <TopHeroSection navigate={navigate} />;
      }
    }
  };

  return (
    <div className="min-h-screen w-full">
      <Header navigate={navigate} />
      <main className="flex items-center justify-center py-8 sm:py-12 md:py-16">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
