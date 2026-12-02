import { useQuery } from "@tanstack/react-query";

export type LeetCodeStats = {
  username: string;
  totalSolved: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  totalQuestions: number;
  ranking: number | null;
  streak: number | null;
  totalActiveDays: number | null;
  isLive: boolean;
  lastSyncedAt: string | null;
};

const FALLBACK_STATS: LeetCodeStats = {
  username: "Ragunthan",
  totalSolved: 68,
  easySolved: 25,
  mediumSolved: 36,
  hardSolved: 7,
  totalQuestions: 4129,
  ranking: 2403502,
  streak: 12,
  totalActiveDays: 25,
  isLive: false,
  lastSyncedAt: null,
};

async function fetchJsonWithTimeout(url: string, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchLiveLeetCodeStats(username: string): Promise<LeetCodeStats> {
  // Query CORS-friendly live LeetCode endpoints in priority order; merge calendar streak when available.
  const endpoints = [
    async (): Promise<LeetCodeStats> => {
      const data = await fetchJsonWithTimeout(
        `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(username)}`,
      );
      if (typeof data?.totalSolved !== "number") throw new Error("Invalid payload");
      return {
        username,
        totalSolved: data.totalSolved,
        easySolved: data.easySolved ?? 0,
        mediumSolved: data.mediumSolved ?? 0,
        hardSolved: data.hardSolved ?? 0,
        totalQuestions: data.totalQuestions ?? 3500,
        ranking: typeof data.ranking === "number" ? data.ranking : null,
        streak: null,
        totalActiveDays: null,
        isLive: true,
        lastSyncedAt: new Date().toISOString(),
      };
    },
    async (): Promise<LeetCodeStats> => {
      const data = await fetchJsonWithTimeout(
        `https://competeapi.vercel.app/user/leetcode/${encodeURIComponent(username)}`,
      );
      const ac = data?.data?.matchedUser?.submitStats?.acSubmissionNum;
      if (!Array.isArray(ac)) throw new Error("Invalid payload");
      const getCount = (diff: string) =>
        ac.find((x: { difficulty?: string; count?: number }) => x.difficulty === diff)?.count ?? 0;
      const cal = data?.data?.matchedUser?.userCalendar;
      return {
        username,
        totalSolved: getCount("All"),
        easySolved: getCount("Easy"),
        mediumSolved: getCount("Medium"),
        hardSolved: getCount("Hard"),
        totalQuestions: 3500,
        ranking: null,
        streak: typeof cal?.streak === "number" ? cal.streak : null,
        totalActiveDays: typeof cal?.totalActiveDays === "number" ? cal.totalActiveDays : null,
        isLive: true,
        lastSyncedAt: new Date().toISOString(),
      };
    },
    async (): Promise<LeetCodeStats> => {
      const data = await fetchJsonWithTimeout(
        `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/solved`,
      );
      if (typeof data?.solvedProblem !== "number") throw new Error("Invalid payload");
      return {
        username,
        totalSolved: data.solvedProblem,
        easySolved: data.easySolved ?? 0,
        mediumSolved: data.mediumSolved ?? 0,
        hardSolved: data.hardSolved ?? 0,
        totalQuestions: 3500,
        ranking: null,
        streak: null,
        totalActiveDays: null,
        isLive: true,
        lastSyncedAt: new Date().toISOString(),
      };
    },
  ];

  // Run primary + competeapi in parallel so we get both totalQuestions/ranking and streak when possible
  const settled = await Promise.allSettled(endpoints.map((fn) => fn()));
  const fulfilled = settled
    .filter((r): r is PromiseFulfilledResult<LeetCodeStats> => r.status === "fulfilled")
    .map((r) => r.value);

  const primary = fulfilled[0];
  if (primary) {
    const secondary = fulfilled.find((s) => s.streak !== null);
    return {
      ...primary,
      streak: primary.streak ?? secondary?.streak ?? null,
      totalActiveDays: primary.totalActiveDays ?? secondary?.totalActiveDays ?? null,
    };
  }

  // Last-resort fallback to the user's GitHub-hosted stats snapshot
  try {
    const gh = await fetchJsonWithTimeout(
      "https://raw.githubusercontent.com/ragunthan-source/ragunthan-source/main/data/leetcode_stats.json",
    );
    if (typeof gh?.solvedTotal === "number") {
      return {
        username,
        totalSolved: gh.solvedTotal,
        easySolved: gh.easySolved ?? 0,
        mediumSolved: gh.mediumSolved ?? 0,
        hardSolved: gh.hardSolved ?? 0,
        totalQuestions: gh.totalQuestions ?? 3300,
        ranking: typeof gh.ranking === "number" ? gh.ranking : null,
        streak: null,
        totalActiveDays: null,
        isLive: true,
        lastSyncedAt: new Date().toISOString(),
      };
    }
  } catch {
    // Fall through to static fallback
  }

  return FALLBACK_STATS;
}

export function useLeetCodeStats(username = "Ragunthan") {
  return useQuery({
    queryKey: ["leetcode-stats", username],
    queryFn: () => fetchLiveLeetCodeStats(username),
    initialData: FALLBACK_STATS,
    initialDataUpdatedAt: 0,
    staleTime: 60 * 1000, // 1 minute
    refetchInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
    refetchOnWindowFocus: true,
    retry: 1,
  });
}
