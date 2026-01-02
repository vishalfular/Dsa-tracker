import { useMemo } from "react";

export function useStats(questions, progressMap) {
  return useMemo(() => {
    const stats = { Easy: 0, Medium: 0, Hard: 0 };

    questions.forEach(q => {
      if (progressMap[q.id]?.completed) {
        stats[q.difficulty]++;
      }
    });

    return stats;
  }, [questions, progressMap]);
}
