// utils/HydrationManager.js
import { useEffect, useState, createContext, useContext } from 'react';

// Create context for hydration management
export const HydrationContext = createContext();

export const HydrationProvider = ({ children }) => {
  const [hydrationStatus, setHydrationStatus] = useState({
    headerOne: false,
    headerTwo: false,
    hero: false,
    critical: false, // Critical content loaded
    aboveFold: false, // Above-the-fold content loaded
  });

  const [hydrationQueue, setHydrationQueue] = useState([
    { id: 'headerOne', priority: 10, loaded: false },
    { id: 'headerTwo', priority: 9, loaded: false },
    { id: 'hero', priority: 8, loaded: false },
    { id: 'critical', priority: 7, loaded: false },
  ]);

  const markAsHydrated = (componentId) => {
    setHydrationStatus(prev => ({
      ...prev,
      [componentId]: true
    }));

    setHydrationQueue(prev =>
      prev.map(item =>
        item.id === componentId ? { ...item, loaded: true } : item
      )
    );
  };

  const isHydrated = (componentId) => hydrationStatus[componentId];

  // Auto-progress hydration based on priority
  useEffect(() => {
    const unloaded = hydrationQueue.filter(item => !item.loaded);
    if (unloaded.length > 0) {
      const highestPriority = unloaded.sort((a, b) => b.priority - a.priority)[0];
      
      // Auto-hydrate after short delay
      const timer = setTimeout(() => {
        markAsHydrated(highestPriority.id);
      }, highestPriority.id === 'critical' ? 100 : 50);
      
      return () => clearTimeout(timer);
    }
  }, [hydrationQueue]);

  return (
    <HydrationContext.Provider value={{ hydrationStatus, markAsHydrated, isHydrated }}>
      {children}
    </HydrationContext.Provider>
  );
};

// Custom hook for components
export const useHydration = (componentId, options = {}) => {
  const { markAsHydrated, isHydrated } = useContext(HydrationContext);
  const { autoHydrate = true, delay = 0 } = options;

  useEffect(() => {
    if (autoHydrate) {
      const timer = setTimeout(() => {
        markAsHydrated(componentId);
      }, delay);
      
      return () => clearTimeout(timer);
    }
  }, [componentId, autoHydrate, delay, markAsHydrated]);

  return {
    isHydrated: isHydrated(componentId),
    markHydrated: () => markAsHydrated(componentId)
  };
};