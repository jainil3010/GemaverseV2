import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import { checkAuthClientSide } from "@/utils/auth";
import { apiFetch, apiFetchVoid } from "@/lib/api";

type Player = {
  puuid: string;
  teamId?: string;
  characterId?: string;
  gameName?: string;
  tagLine?: string;
  stats?: { kills?: number; deaths?: number; assists?: number };
};

const LABELS = [
  { key: "GOOD_IGL", text: "Good IGL" },
  { key: "TEAM_PLAYER", text: "Team Player" },
  { key: "CLUTCH", text: "Clutch" },
  { key: "SMURFING", text: "Smurfing" },
  { key: "GRIEFING", text: "Griefing" },
  { key: "TOXIC", text: "Toxic" },
];

export default function ValorantBehaviorPage() {
  const router = useRouter();
  const { matchId } = router.query as { matchId?: string };
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL as string;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [tagging, setTagging] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [myPuuid, setMyPuuid] = useState<string | null>(null);
  const [agentNameById, setAgentNameById] = useState<Record<string, string>>({});

  useEffect(() => {
    (async () => {
      const { authenticated, userId } = await checkAuthClientSide();
      if (!authenticated) {
        router.push("/");
        return;
      }
      setUserId(userId || null);
    })();
  }, [router]);

  useEffect(() => {
    if (!userId) return;
    (async () => {
      try {
        const user = await apiFetch<any>(`/user/getuserdata?uid=${encodeURIComponent(userId)}`);
        setMyPuuid(user?.valorant_puuid || null);
      } catch (_) {
        // ignore
      }
    })();
  }, [userId]);

  useEffect(() => {
    if (!matchId) return;
    (async () => {
      setLoading(true);
      try {
        const data = await apiFetch<any>(`/valorant-behavior/match/${encodeURIComponent(matchId)}`);
        const playersList: Player[] = Array.isArray(data?.match?.matchData?.players)
          ? data.match.matchData.players
          : [];
        setPlayers(playersList);
        setError(null);
      } catch (e: any) {
        setError(e?.message || "Error");
      } finally {
        setLoading(false);
      }
    })();
  }, [matchId]);

  // Fetch Valorant content for mapping IDs → names
  useEffect(() => {
    (async () => {
      try {
        const content = await apiFetch<any>(`/valorant-content?locale=en-US`);
        const byId = content?.byId || {};
        setAgentNameById(byId.agents || {});
      } catch (_) {
        // ignore
      }
    })();
  }, []);

  const handleTag = async (targetPuuid: string, label: string) => {
    if (!userId || !matchId) return;
    // Prevent tagging self using user's Valorant PUUID
    if (myPuuid && targetPuuid === myPuuid) {
      alert("You cannot tag yourself.");
      return;
    }
    setTagging(`${targetPuuid}:${label}`);
    try {
      await apiFetchVoid(`/valorant-behavior/tag`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ matchId, taggerUserId: userId, targetPuuid, label }),
      });
      alert("Tag submitted");
    } catch (e: any) {
      alert(e?.message || "Error submitting tag");
    } finally {
      setTagging(null);
    }
  };

  const teamGroups = useMemo(() => {
    const groups: Record<string, Player[]> = {};
    for (const p of players) {
      const key = p.teamId || "Unknown";
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    }
    return groups;
  }, [players]);

  if (!matchId) return (
    <div className="relative min-h-screen bg-[#080312] text-white">
      <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
        <div className="max-w-5xl mx-auto">
          <div className="p-6">Missing matchId</div>
        </div>
      </div>
    </div>
  );
  if (loading) return (
    <div className="relative min-h-screen bg-[#080312] text-white">
      <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
        <div className="max-w-5xl mx-auto">
          <div className="p-6">Loading...</div>
        </div>
      </div>
    </div>
  );
  if (error) return (
    <div className="relative min-h-screen bg-[#080312] text-white">
      <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
        <div className="max-w-5xl mx-auto">
          <div className="p-6 text-red-400">{error}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#080312] text-white">
      <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">Valorant Behavior Tagging</h2>
          <p className="mb-5">Match: {matchId}</p>

      {Object.entries(teamGroups).map(([team, list]) => (
        <div key={team} style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Team {team}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 12 }}>
            {list.map((p) => (
              <div key={p.puuid} style={{ border: "1px solid #333", borderRadius: 8, padding: 12 }}>
                <div style={{ fontWeight: 600 }}>
                  {p.gameName || p.puuid} {p.tagLine ? `#${p.tagLine}` : ""}
                </div>
                <div style={{ fontSize: 12, opacity: 0.8, marginBottom: 8 }}>Agent: {agentNameById[p.characterId || ""] || p.characterId || "-"}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {LABELS.map((l) => (
                    <button
                      key={l.key}
                      onClick={() => handleTag(p.puuid, l.key)}
                      disabled={tagging === `${p.puuid}:${l.key}`}
                      style={{
                        padding: "6px 10px",
                        borderRadius: 6,
                        border: "1px solid #555",
                        cursor: "pointer",
                        background: "#111",
                        color: "#fff",
                      }}
                    >
                      {l.text}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
        </div>
      </div>
    </div>
  );
}


