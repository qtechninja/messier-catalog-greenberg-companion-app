import { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

const ProgressContext = createContext(null);

const MILESTONES = [25, 50, 75, 110];

export function ProgressProvider({ children }) {
  const [observed, setObserved] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('observed') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [imaged, setImaged] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('imaged') || '[]'));
    } catch {
      return new Set();
    }
  });

  const [milestone, setMilestone] = useState(null);
  const seenMilestones = useRef(new Set(
    JSON.parse(localStorage.getItem('seenMilestones') || '[]')
  ));

  const checkMilestone = useCallback((set, kind, prevSize) => {
    for (const m of MILESTONES) {
      const key = `${kind}-${m}`;
      if (set.size >= m && prevSize < m && !seenMilestones.current.has(key)) {
        seenMilestones.current.add(key);
        localStorage.setItem('seenMilestones', JSON.stringify([...seenMilestones.current]));
        setMilestone({ count: m, kind });
        break;
      }
    }
  }, []);

  const toggleObserved = useCallback((id) => {
    setObserved((prev) => {
      const next = new Set(prev);
      const prevSize = next.size;
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        checkMilestone(next, 'Observed', prevSize);
      }
      localStorage.setItem('observed', JSON.stringify([...next]));
      return next;
    });
  }, [checkMilestone]);

  const toggleImaged = useCallback((id) => {
    setImaged((prev) => {
      const next = new Set(prev);
      const prevSize = next.size;
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
        checkMilestone(next, 'Imaged', prevSize);
      }
      localStorage.setItem('imaged', JSON.stringify([...next]));
      return next;
    });
  }, [checkMilestone]);

  const dismissMilestone = useCallback(() => setMilestone(null), []);

  return (
    <ProgressContext.Provider value={{ observed, imaged, toggleObserved, toggleImaged, milestone, dismissMilestone }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
