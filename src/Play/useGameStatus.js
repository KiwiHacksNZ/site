import { useEffect, useState } from "react";
import { statusReaders } from "./status";

const REFRESH_MS = 15000;

// { [game.id]: undefined (still checking) | null (not answering) | { online, max, players } }
export function useGameStatus(games) {
  const [statuses, setStatuses] = useState({});

  useEffect(() => {
    const timers = [];
    let cancelled = false;

    for (const game of games) {
      const read = statusReaders[game.status?.type];
      if (!read) continue;

      const refresh = async () => {
        let result = null;
        try {
          result = await read(game.status);
        } catch {
          result = null;
        }
        if (!cancelled) setStatuses((prev) => ({ ...prev, [game.id]: result }));
      };

      refresh();
      timers.push(setInterval(() => !document.hidden && refresh(), REFRESH_MS));
    }

    return () => {
      cancelled = true;
      timers.forEach(clearInterval);
    };
  }, [games]);

  return statuses;
}
