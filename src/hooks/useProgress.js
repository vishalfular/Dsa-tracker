import { useEffect, useState } from "react";

export function useProgress() {
  const [progressMap, setProgressMap] = useState(() => {
    const saved = localStorage.getItem("dsa_progress_map");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("dsa_progress_map", JSON.stringify(progressMap));
  }, [progressMap]);

  const toggleSolved = (id) => {
    setProgressMap(prev => {
      const curr = prev[id] || {};
      return {
        ...prev,
        [id]: {
          ...curr,
          completed: !curr.completed,
          lastSolvedAt: !curr.completed ? Date.now() : null
        }
      };
    });
  };

  const toggleRevision = (id) => {
    setProgressMap(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        needsRevision: !prev[id]?.needsRevision
      }
    }));
  };

  return {
    progressMap,
    toggleSolved,
    toggleRevision
  };
}
