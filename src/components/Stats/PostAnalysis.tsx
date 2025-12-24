import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import AscentScatter from "./AscentScatter";
import { fetchPostAnalysis, triggerPostAnalysis, fetchValorantContent, apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import InsightCards from "./InsightCards";
import CoachingRecommendations from "./CoachingRecommendations";
import EnhancedMetrics from "./EnhancedMetrics";
// heatmap.js loaded via CDN script tag in _document.tsx, accessible as window.h337

const PostAnalysis = ({ overview }: { overview?: any }) => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'completed' | 'failed' | 'not_found'>('idle');
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [raw, setRaw] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aiStats, setAiStats] = useState<any | null>(null);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const userId = useSelector((state: AppState) => state.auth.userId);

  const latestMatchId = useMemo(() => {
    const list = Array.isArray(overview?.lastMatches) ? overview.lastMatches : [];
    return list.length > 0 ? list[0]?.matchId || null : null;
  }, [overview]);

  // Kick off generation if missing, then poll until completed
  useEffect(() => {
    let cancelled = false;
    let timer: any = null;
    async function initial() {
      if (!latestMatchId || !userId) return;
      setLoading(true);
      try {
        const res = await fetchPostAnalysis(latestMatchId, userId);
        if (cancelled) return;
        if (res.status === 'not_found') {
          await triggerPostAnalysis(latestMatchId, userId);
          setStatus('pending');
        } else if (res.status === 'completed') {
          // console.log(res.raw, res.content);
          setRaw(res.raw);
          setAnalysis(res.content || null);
          setStatus('completed');
        } else {
          setStatus(res.status);
        }
        setError(null);
      } catch (e: any) {
        if (!cancelled) setError(e?.message || 'Failed to load analysis');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    async function loadAiStats() {
      if (!latestMatchId || !userId) return;
      setAiLoading(true);
      try {
        const data = await apiFetch<any>(`/valorant-aistats/match/${latestMatchId}?userId=${userId}`);
        if (!cancelled) setAiStats(data);
      } catch (e) {
        if (!cancelled) setAiStats(null);
      } finally {
        if (!cancelled) setAiLoading(false);
      }
    }

    async function poll() {
      if (!latestMatchId || !userId) return;
      try {
        const res = await fetchPostAnalysis(latestMatchId, userId);
        if (cancelled) return;
        if (res.status === 'completed') {
          setAnalysis(res.content || null);
          setStatus('completed');
          return;
        }
        if (res.status === 'failed') {
          setStatus('failed');
          return;
        }
      } catch (_) {
        // ignore transient errors during polling
      }
      timer = setTimeout(poll, 3000);
    }

    initial();
    loadAiStats();
    timer = setTimeout(poll, 3000);
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [latestMatchId, userId]);

  const header = useMemo(() => {
    const m = analysis?.metadata || {};
    const score = typeof m.scoreline === 'string' && m.scoreline.includes('-') ? m.scoreline.split('-') : null;
    const a = Number(score?.[0] || 0);
    const b = Number(score?.[1] || 0);
    const dateLabel = m.dateISO ? new Date(m.dateISO).toLocaleDateString() : undefined;
    const gameLengthMs = raw?.matchData?.matchInfo?.gameLengthMillis ?? null;
    const durationLabel = (() => {
      if (!Number.isFinite(gameLengthMs)) return '—';
      const totalSeconds = Math.max(0, Math.floor(gameLengthMs / 1000));
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      return `${mins}m ${secs.toString().padStart(2, '0')}s`;
    })();
    return {
      mapName: m.mapName || 'Ascent',
      scoreA: Number.isFinite(a) ? a : 13,
      scoreB: Number.isFinite(b) ? b : 9,
      dateLabel: dateLabel || '—',
      mode: m.mode || 'Unrated',
      durationLabel,
      agent: m.agent || 'Jett',
      role: m.role || 'Duelist',
      rankDeltaRR: typeof m.rankDeltaRR === 'number' ? m.rankDeltaRR : 0,
    };
  }, [analysis, raw?.matchData?.matchInfo?.gameLengthMillis]);

  const playerPuuid = raw?.puuid as string | undefined;
  const roundsCount = raw?.matchData?.roundResults?.length || 0;
  const [contentCharacters, setContentCharacters] = useState<any[] | null>(null);

  // Derive impact score and economy rating from deterministic AI metrics (aiStats)
  const derivedTopStats = useMemo(() => {
    const base = analysis?.topStats || {};
    const metrics = aiStats?.metrics;
    let impactScore = base.impactScore;
    let economyRating = base.economyRating;

    if (metrics) {
      const parts: number[] = [];
      const maybePush = (v?: number) => {
        if (typeof v === "number" && Number.isFinite(v)) parts.push(v);
      };
      maybePush(metrics.openingDuels?.openingDuelWinRate);
      maybePush(metrics.trades?.tradeSuccessRate);
      maybePush(metrics.clutches?.overallClutchWinRate);
      maybePush(metrics.multiKills?.multiKillRoundWinRate);
      maybePush(metrics.postPlant?.postPlantWinRate);
      maybePush(metrics.plantTiming?.plantSuccessRate);

      if (parts.length > 0) {
        const avg = parts.reduce((a, b) => a + b, 0) / parts.length;
        impactScore = avg;
      }

      if (typeof metrics.economy?.economyEfficiency === "number") {
        // Scale wins-per-credit to a friendlier number
        economyRating = metrics.economy.economyEfficiency * 1000;
      }
    }

    return {
      ...base,
      impactScore,
      economyRating,
    };
  }, [analysis?.topStats, aiStats?.metrics]);

  // Resolve agent portrait from Valorant content (MongoDB-stored) or fallback to overview
  const agentImgSrc = useMemo(() => {
    // Prefer: match player's agentId via contentCharacters (fetched from backend Valorant content)
    const agentId = (() => {
      if (playerPuuid && raw?.matchData?.players) {
        const p = raw.matchData.players.find((pl: any) => pl.puuid === playerPuuid);
        return p?.characterId;
      }
      return null;
    })();

    if (agentId && Array.isArray(contentCharacters)) {
      const found = contentCharacters.find((c: any) => String(c.id || '').toLowerCase() === String(agentId).toLowerCase());
      if (found) {
        return (
          found.displayIcon ||
          found.displayIconSmall ||
          found.killfeedPortrait ||
          found.minimapPortrait ||
          found.fullPortraitV2 ||
          found.fullPortrait ||
          found.bustPortrait ||
          found.background
        );
      }
    }

    // Fallback to overview topAgents enriched images
    const top = Array.isArray(overview?.topAgents) ? overview.topAgents[0] : null;
    if (top?.agentImages) {
      return (
        top.agentImages.displayIcon ||
        top.agentImages.displayIconSmall ||
        top.agentImages.killfeedPortrait ||
        top.agentImages.minimapPortrait ||
        top.agentImages.fullPortraitV2 ||
        top.agentImages.fullPortrait ||
        top.agentImages.bustPortrait ||
        top.agentImages.background
      );
    }

    // Final fallback
    return "https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png";
  }, [contentCharacters, overview?.topAgents, playerPuuid, raw?.matchData?.players]);

  // --- HEATMAP section ---
  const W = 640, H = 640;
  const [showScatter, setShowScatter] = useState<boolean>(true);
  const [filterKills, setFilterKills] = useState<boolean>(true);
  const [filterDeaths, setFilterDeaths] = useState<boolean>(true);
  const [selectedRounds, setSelectedRounds] = useState<number[]>([]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const content = await fetchValorantContent('en-US');
        if (!cancelled) setContentCharacters(Array.isArray(content?.characters) ? content.characters : []);
      } catch (_) {
        // ignore; the scatter will fallback to media.valorant-api.com
      }
    })();
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (roundsCount > 0) {
      // Initialize only when empty or size mismatch
      setSelectedRounds(prev => (prev.length === roundsCount ? prev : Array.from({ length: roundsCount }, (_, i) => i + 1)));
    } else {
      setSelectedRounds([]);
    }
  }, [roundsCount]);

  // Fixed world-space bounds for Valorant maps (from Riot API)
  // These are approximate bounds that work for most maps
  const MAP_BOUNDS = {
    minX: -5174,
    maxX: 5271,
    minY: -5170,
    maxY: 5894,
  };
  // AI insights (sanitized: no evidence shown)
  const sanitizedInsights = useMemo(() => {
    return (aiStats?.insights?.insights || []).map((ins: any) => ({
      ...ins,
      evidence: []
    }));
  }, [aiStats]);

  const sanitizedCoaching = useMemo(() => {
    return (aiStats?.insights?.coachingRecommendations || []).map((c: any) => ({
      ...c,
      evidence: []
    }));
  }, [aiStats]);

  const trainingPlans = useMemo(() => {
    return aiStats?.insights?.trainingPlans || [];
  }, [aiStats]);

  // Convert world position to pixel coordinates
  function worldToPixel(loc: any) {
    const x = Number(loc.x) || 0;
    const y = Number(loc.y) || 0;
    const nx = (x - MAP_BOUNDS.minX) / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX);
    const ny = (y - MAP_BOUNDS.minY) / (MAP_BOUNDS.maxY - MAP_BOUNDS.minY);
    return {
      x: nx * W,
      y: (1 - ny) * H, // invert Y axis (image origin is top-left)
    };
  }

  function extractHeatPoints(matchData: any, puuid: string | null, kind: 'kills' | 'deaths') {
    const rounds = Array.isArray(matchData?.roundResults) ? matchData.roundResults : [];
    const pts: Array<{ x: number; y: number; value: number }> = [];
    
    for (const rr of rounds) {
      // Build team map for filtering
      const teamByPuuid: Record<string, string> = {};
      (rr?.playerStats || []).forEach((ps: any) => {
        teamByPuuid[ps.puuid] = ps.teamId;
      });

      for (const ps of (rr?.playerStats || [])) {
        for (const k of (ps?.kills || [])) {
          let loc: any = null;
          if (kind === 'deaths' && k?.victim === puuid && k?.victimLocation) {
            loc = k.victimLocation;
          } else if (kind === 'kills' && k?.killer === puuid) {
            // Try killerLocation first
            if (k?.killerLocation) {
              loc = k.killerLocation;
            } else if (Array.isArray(k?.playerLocations)) {
              // playerLocations is an array of objects with {puuid, location: {x, y}}
              const killerData = k.playerLocations.find((pl: any) => pl?.puuid === k.killer);
              if (killerData?.location) {
                loc = killerData.location;
              }
            }
          }
          
          if (loc && loc.x !== undefined && loc.y !== undefined) {
            const px = worldToPixel(loc);
            // Only add points that are within bounds
            if (px.x >= 0 && px.x <= W && px.y >= 0 && px.y <= H) {
              pts.push({ x: Math.round(px.x), y: Math.round(px.y), value: 1 });
            }
          }
        }
      }
    }
    return pts;
  }

  // Render the heatmaps when analysis updates and heatmap.js is loaded
  // removed legacy heatmap.js usage

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-4 text-neutral-200">
      {/* PAGE HEADER */}
      <div className="flex items-start gap-4">
        {/* Sticky Agent Portrait (desktop) */}
        <aside className="hidden md:block sticky top-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden border border-neutral-700 bg-neutral-900">
            <Image
              src={agentImgSrc}
              alt="Agent"
              width={96}
              height={96}
              className="w-full h-full object-cover"
            />
          </div>
        </aside>

        {/* Header summary */}
        <header className="flex-1 border border-neutral-800 rounded-xl p-4 bg-[#151822]">
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <h1 className="text-lg font-semibold">{header.mapName} — <span className="text-green-400">{header.scoreA}</span> : <span className="text-red-400">{header.scoreB}</span></h1>
            <div className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">{header.dateLabel}</div>
          </div>
          <p className="text-sm text-neutral-400 mt-1">Mode: {header.mode} • Duration: {header.durationLabel}</p>
          <p className="mt-1">Agent: <span className="font-semibold">{header.agent}</span> • Role: {header.role} • <span className="text-green-400 font-semibold">Rank Δ: {header.rankDeltaRR >= 0 ? `+${header.rankDeltaRR}` : header.rankDeltaRR} RR</span></p>
        </header>
      </div>

      {/* TOP STATS */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">K / D / A</div>
          <div className="text-2xl font-bold mt-1">{analysis?.topStats?.kda ? `${analysis.topStats.kda.k} / ${analysis.topStats.kda.d} / ${analysis.topStats.kda.a}` : '—'}</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">HS% / ADR</div>
          <div className="text-2xl font-bold mt-1">{typeof analysis?.topStats?.headshotPercent === 'number' ? `${Math.round(analysis.topStats.headshotPercent)}%` : '—'} / {typeof analysis?.topStats?.adr === 'number' ? Math.round(analysis.topStats.adr) : '—'}</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">Impact Score</div>
          <div className="text-2xl font-bold mt-1">{typeof derivedTopStats?.impactScore === 'number' ? Math.round(derivedTopStats.impactScore) : '—'}</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">Economy Rating</div>
          <div className="text-2xl font-bold mt-1">{typeof derivedTopStats?.economyRating === 'number' ? Math.round(derivedTopStats.economyRating) : '—'}</div>
        </div>
      </section>

      {/* ROUND TIMELINE */}
      <section className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">Round Timeline</h2>
          <div className="text-xs text-neutral-400">Legend: <span className="ml-2">★ clutch</span> <span className="ml-2">⚡ entry</span> <span className="ml-2">✚ multi</span> <span className="ml-2">$ buy</span></div>
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {(Array.isArray(analysis?.timeline) && analysis.timeline.length > 0
            ? analysis.timeline
            : Array.from({ length: 24 }, (_, idx) => ({ roundNumber: idx + 1, result: (idx + 1) % 3 === 0 ? 'L' : 'W', flags: {} }))
          ).map((r: any) => {
            const isLoss = r.result === 'L';
            const titleBits = [`Round ${r.roundNumber}`];
            if (r.flags?.clutch) titleBits.push('clutch');
            if (r.flags?.entry) titleBits.push('entry');
            if (r.flags?.multi) titleBits.push('multi');
            if (r.flags?.buyType) titleBits.push(String(r.flags.buyType));
            return (
              <div
                key={r.roundNumber}
                className={`w-9 h-9 flex items-center justify-center rounded text-xs select-none ${isLoss ? 'bg-red-600' : 'bg-green-600'}`}
                title={titleBits.join(' • ')}
              >
                {r.result}
              </div>
            );
          })}
        </div>
      </section>

      {/* MAPS ROW */}
      <section className="grid md:grid-cols-2 gap-3">
        {/* Heatmap */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Ascent Analysis (You)</h3>
            <div className="flex gap-2 text-xs">
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={showScatter} onChange={(e)=>setShowScatter(e.target.checked)} />Scatter
              </label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={filterKills} onChange={(e)=>setFilterKills(e.target.checked)} />Kills
              </label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={filterDeaths} onChange={(e)=>setFilterDeaths(e.target.checked)} />Killed
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
            {showScatter && (<div>
              <div className="text-xs text-neutral-400 mb-1">Scatter — You</div>
              <AscentScatter
                matchData={raw?.matchData}
                mapImage={raw?.mapImage}
                puuid={playerPuuid || ''}
                width={W}
                height={H}
                showKills={filterKills}
                showDeaths={filterDeaths}
                rounds={selectedRounds}
              />
            </div>)}
            {/* Round selector */}
            <div>
              <div className="text-xs text-neutral-400 mb-2">Rounds</div>
              <div className="flex flex-wrap gap-1">
                <button
                  className="px-2 py-1 text-xs rounded bg-neutral-800 border border-neutral-700"
                  onClick={() => setSelectedRounds(Array.from({ length: roundsCount }, (_, i) => i + 1))}
                >
                  All
                </button>
                <button
                  className="px-2 py-1 text-xs rounded bg-neutral-800 border border-neutral-700"
                  onClick={() => setSelectedRounds([])}
                >
                  None
                </button>
                {Array.from({ length: roundsCount }, (_, i) => i + 1).map((n) => {
                  const active = selectedRounds.includes(n);
                  return (
                    <button
                      key={n}
                      onClick={() => setSelectedRounds(prev => (prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]))}
                      className={`w-8 h-8 rounded border text-xs ${active ? 'bg-blue-600 border-blue-500' : 'bg-neutral-800 border-neutral-700'}`}
                      title={`Round ${n}`}
                    >
                      {n}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
        {/* AI Insights (sanitized, no evidence) */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">AI Insights (Last Match)</h3>
            {aiLoading && <span className="text-xs text-neutral-400">Generating…</span>}
          </div>
          <InsightCards insights={sanitizedInsights} />
          {!aiLoading && sanitizedInsights.length === 0 && (
            <div className="text-sm text-neutral-400">No AI insights yet for this match.</div>
          )}
        </div>
      </section>

      {/* CONTEXT + ABILITY ROW */}
      <section className="grid md:grid-cols-2 gap-3">
        {/* Contextual metrics */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">Contextual Performance</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Entry success</div>
              <div className="text-xl font-semibold">{typeof analysis?.contextual?.entrySuccessPercent === 'number' ? `${Math.round(analysis.contextual.entrySuccessPercent)}%` : '—'}</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">First deaths</div>
              <div className="text-xl font-semibold">{typeof analysis?.contextual?.firstDeaths === 'number' ? analysis.contextual.firstDeaths : '—'}</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Trade efficiency</div>
              <div className="text-xl font-semibold">{typeof analysis?.contextual?.tradeEfficiencyPercent === 'number' ? `${Math.round(analysis.contextual.tradeEfficiencyPercent)}%` : '—'}</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Clutch win rate</div>
              <div className="text-xl font-semibold">{analysis?.contextual?.clutch ? `${analysis.contextual.clutch.won}/${analysis.contextual.clutch.attempts}` : '—'}</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3 col-span-2">
              <div className="text-neutral-400">Multi-kill rounds</div>
              <div className="text-xl font-semibold">{typeof analysis?.contextual?.multiKillRounds === 'number' ? analysis.contextual.multiKillRounds : '—'}</div>
            </div>
          </div>
        </div>
        {/* Ability usage */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">Ability Usage (Agent)</h3>
          <div className="space-y-3 text-sm">
            {/* Simple bar rows */}
            <div>
              <div className="flex justify-between"><span>Q</span><span>{analysis?.abilityUsage?.Q?.castsPerRound ?? 0} casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: `${Math.min(100, Math.round((analysis?.abilityUsage?.Q?.castsPerRound ?? 0) * 50))}%` }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>E</span><span>{analysis?.abilityUsage?.E?.castsPerRound ?? 0} casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: `${Math.min(100, Math.round((analysis?.abilityUsage?.E?.castsPerRound ?? 0) * 50))}%` }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>C</span><span>{analysis?.abilityUsage?.C?.castsPerRound ?? 0} casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: `${Math.min(100, Math.round((analysis?.abilityUsage?.C?.castsPerRound ?? 0) * 50))}%` }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>X</span><span>{analysis?.abilityUsage?.X?.castsPerRound ?? 0} casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: `${Math.min(100, Math.round((analysis?.abilityUsage?.X?.castsPerRound ?? 0) * 50))}%` }} /></div>
            </div>
            <div className="text-neutral-400">Flash hit rate: <span className="text-neutral-200">{analysis?.abilityUsage?.flashHitRatePercent ?? 0}%</span> • Smokes uptime: <span className="text-neutral-200">{analysis?.abilityUsage?.smokesUptimePercent ?? 0}%</span> • Utility assists: <span className="text-neutral-200">{analysis?.abilityUsage?.utilityAssists ?? 0}</span></div>
            <div className="text-xs italic text-neutral-400">AI note: {analysis?.abilityUsage?.aiNote || '—'}</div>
          </div>
        </div>
      </section>

      {/* ECONOMY + AI COACHING ROW */}
      <section className="grid md:grid-cols-2 gap-3">
        {/* Economy insights */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">Economy Insights</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Win rate by buy</div>
              <div className="mt-1">Eco <span className="font-semibold">{analysis?.economy?.winRateByBuy?.eco ?? 0}%</span></div>
              <div>Force <span className="font-semibold">{analysis?.economy?.winRateByBuy?.force ?? 0}%</span></div>
              <div>Full <span className="font-semibold">{analysis?.economy?.winRateByBuy?.full ?? 0}%</span></div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Bad buys flagged</div>
              <ul className="list-disc list-inside mt-1">
                {(Array.isArray(analysis?.economy?.badBuys) && analysis.economy.badBuys.length > 0) ? analysis.economy.badBuys.map((b: string, i: number) => (
                  <li key={i}>{b}</li>
                )) : <li>—</li>}
              </ul>
            </div>
            <div className="col-span-2">
              {/* Simple placeholder chart */}
              <div className="text-neutral-400 mb-1">Credits spent vs value</div>
              <svg viewBox="0 0 600 160" className="w-full h-40 bg-neutral-900 rounded border border-neutral-800">
                <polyline fill="none" stroke="#bbb" strokeWidth={2} points="0,120 60,110 120,100 180,90 240,110 300,80 360,95 420,70 480,85 540,60 600,72" />
              </svg>
            </div>
          </div>
        </div>

        {/* AI Coaching */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">AI Coaching</h3>
          <div className="text-sm"><span className="text-neutral-400">Playstyle:</span> <span className="font-semibold">{analysis?.coaching?.playstyleLabel || '—'}{typeof analysis?.coaching?.playstyleScore === 'number' ? ` (${analysis.coaching.playstyleScore.toFixed(2)})` : ''}</span></div>
          <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="font-semibold mb-1">Strengths</div>
              <ul className="list-disc list-inside text-neutral-300">
                {(Array.isArray(analysis?.coaching?.strengths) && analysis.coaching.strengths.length > 0) ? analysis.coaching.strengths.map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                )) : <li>—</li>}
              </ul>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="font-semibold mb-1">Focus</div>
              <ul className="list-disc list-inside text-neutral-300">
                {(Array.isArray(analysis?.coaching?.focus) && analysis.coaching.focus.length > 0) ? analysis.coaching.focus.map((s: string, i: number) => (
                  <li key={i}>{s}</li>
                )) : <li>—</li>}
              </ul>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3 col-span-2">
              <div className="font-semibold mb-1">Next‑match goals</div>
              <ol className="list-decimal list-inside text-neutral-300">
                {(Array.isArray(analysis?.coaching?.nextMatchGoals) && analysis.coaching.nextMatchGoals.length > 0) ? analysis.coaching.nextMatchGoals.map((g: string, i: number) => (
                  <li key={i}>{g}</li>
                )) : <li>—</li>}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* AI Insights & Enhanced Metrics (no evidence shown) */}
      <section className="grid md:grid-cols-2 gap-3">
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">AI Insights</h3>
            {aiLoading && <span className="text-xs text-neutral-400">Generating…</span>}
          </div>
          <InsightCards insights={sanitizedInsights} />
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">Coaching & Training</h3>
          <CoachingRecommendations coaching={sanitizedCoaching} training={trainingPlans} />
        </div>
      </section>

      <section className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
        <h3 className="font-semibold mb-3">Enhanced Performance Metrics</h3>
        <EnhancedMetrics metrics={aiStats?.metrics || {}} />
      </section>

      {/* FOOTER NOTE */}
      <footer className="text-xs text-neutral-500 pt-2">
        *Impact Score = weighted(Entry, Trades, Clutch, ADR, Utility). Expose weight editor.
      </footer>

      {(loading || status === 'pending') && (
        <div className="text-xs text-neutral-400">Generating AI post-analysis… This can take a few seconds.</div>
      )}
      {error && (
        <div className="text-xs text-red-400">{error}</div>
      )}
    </div>
  );
};

export default PostAnalysis;


