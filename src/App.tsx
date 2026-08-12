import React, { useState, useEffect } from 'react';
import HomePage from './pages/home/HomePage';
import AboutPage from './pages/about/AboutPage';
import Loader from './components/Loader/Loader';
import "./styles/Font.css";
/**
 * App Component
 * Acts as a lightweight router to switch between the Homepage and the new About Us page.
 */
const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Minimum loader display time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Listen for back/forward navigation
    window.addEventListener('popstate', handleLocationChange);

    // Custom event for internal navigation
    const handleNavigate = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail && detail.path) {
        window.history.pushState({}, '', detail.path);
        setCurrentPath(detail.path);
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('navigate', handleNavigate);

    // Prevent scrolling when loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('navigate', handleNavigate);
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, [isLoading]);

  return (
    <>
      <Loader isLoading={isLoading} />
      {currentPath === '/about' ? <AboutPage /> : <HomePage />}
    </>
  );
};

export default App;
