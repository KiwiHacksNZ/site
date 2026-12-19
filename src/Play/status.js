const STATS_URL = "https://mc.kiwihacks.com/api/stats";

async function readJSON(url) {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function squaremap({ url }) {
  const { players, max } = await readJSON(url);
  if (!Array.isArray(players)) throw new Error("Missing player list");
  return { online: players.length, max, players };
}

export const statusReaders = {
  // Only count the public servers listed for this game, not the whole network.
  async controller(status) {
    const { servers } = await readJSON(STATS_URL);
    const active = servers.filter((s) => status.servers.includes(s.name) && s.up);
    if (!active.length || active.some((s) => !Number.isInteger(s.online) || s.online < 0)) {
      throw new Error("No player count");
    }

    // The map is optional. A missing player file must not turn into zeroes for every world.
    const map = status.players
      ? await squaremap({ url: status.players }).catch(() => null)
      : null;
    return {
      online: active.reduce((n, s) => n + s.online, 0),
      max: active.reduce((n, s) => n + s.max, 0),
      players: map?.players,
    };
  },
  squaremap,
};
