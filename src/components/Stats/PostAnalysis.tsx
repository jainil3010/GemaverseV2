import React, { useEffect, useMemo, useRef, useState } from "react";
import AscentFavorability from "./AscentFavorability";
import { fetchPostAnalysis, triggerPostAnalysis } from "@/lib/api";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
// heatmap.js loaded via CDN script tag in _document.tsx, accessible as window.h337

const PostAnalysis = ({ overview }: { overview?: any }) => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'completed' | 'failed' | 'not_found'>('idle');
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [raw, setRaw] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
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
    return {
      mapName: m.mapName || 'Ascent',
      scoreA: Number.isFinite(a) ? a : 13,
      scoreB: Number.isFinite(b) ? b : 9,
      dateLabel: dateLabel || '—',
      mode: m.mode || 'Unrated',
      durationLabel: '—',
      partyLabel: '—',
      agent: m.agent || 'Jett',
      role: m.role || 'Duelist',
      rankDeltaRR: typeof m.rankDeltaRR === 'number' ? m.rankDeltaRR : 0,
    };
  }, [analysis]);

  const agentImgSrc = ((overview?.topAgents && Array.isArray(overview.topAgents) && overview.topAgents[0]?.agentImages?.displayIcon) ||
    "https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png");

  // --- HEATMAP section ---
  const heatContainerRefKills = useRef<HTMLDivElement | null>(null);
  const heatContainerRefDeaths = useRef<HTMLDivElement | null>(null);
  const heatInstanceKills = useRef<any>(null);
  const heatInstanceDeaths = useRef<any>(null);
  const W = 640, H = 640;
  const [showKills, setShowKills] = useState<boolean>(true);
  const [showDeaths, setShowDeaths] = useState<boolean>(false);
  const [showFav, setShowFav] = useState<boolean>(false);

  // Fixed world-space bounds for Valorant maps (from Riot API)
  // These are approximate bounds that work for most maps
  const MAP_BOUNDS = {
    minX: -5174,
    maxX: 5271,
    minY: -5170,
    maxY: 5894,
  };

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
  useEffect(() => {
    const hlib: any = (window as any).h337;
    console.log('Heatmap effect triggered. h337:', hlib, 'showKills:', showKills, 'showDeaths:', showDeaths);
    if (!hlib || !hlib.create) {
      console.error('heatmap.js (h337) not loaded or missing .create method');
      return;
    }
    // Create instances once with explicit dimensions
    if (heatContainerRefKills.current && !heatInstanceKills.current && hlib?.create) {
      console.log('Creating kills heatmap instance on container:', heatContainerRefKills.current);
      heatInstanceKills.current = hlib.create({
        container: heatContainerRefKills.current,
        radius: 15,
        maxOpacity: 0.9,
        minOpacity: 0.3,
        blur: 0.85,
        gradient: { 0.0: 'transparent', 0.3: '#1e3a8a', 0.6: '#0ea5e9', 0.8: '#06b6d4', 1.0: '#22d3ee' },
        width: W,
        height: H
      });
      console.log('Kills heatmap instance created:', heatInstanceKills.current);
    }
    if (heatContainerRefDeaths.current && !heatInstanceDeaths.current && hlib?.create) {
      console.log('Creating deaths heatmap instance');
      heatInstanceDeaths.current = hlib.create({
        container: heatContainerRefDeaths.current,
        radius: 15,
        maxOpacity: 0.9,
        minOpacity: 0.3,
        blur: 0.85,
        gradient: { 0.0: 'transparent', 0.3: '#dc2626', 0.6: '#ef4444', 0.8: '#f97316', 1.0: '#fbbf24' },
        width: W,
        height: H
      });
    }
    // Populate data (requires raw.matchData and raw.puuid present in analysis)
    try {
      console.log('Raw data check:', {
        hasMatchData: !!raw?.matchData,
        hasPuuid: !!raw?.puuid,
        roundsCount: raw?.matchData?.roundResults?.length || 0
      });
      
      const kills = extractHeatPoints(raw?.matchData, raw?.puuid || null, 'kills');
      const deaths = extractHeatPoints(raw?.matchData, raw?.puuid || null, 'deaths');
      
      console.log('Kills data points:', kills.length, kills);
      console.log('Deaths data points:', deaths.length, deaths);
      
      // Demo data for testing if no real data
      const demoKills = [
        { x: W * 0.3, y: H * 0.3, value: 1 },
        { x: W * 0.5, y: H * 0.4, value: 1 },
        { x: W * 0.7, y: H * 0.6, value: 1 },
        { x: W * 0.4, y: H * 0.7, value: 1 },
        { x: W * 0.6, y: H * 0.3, value: 1 },
      ];
      
      const killsData = kills.length > 0 ? kills : demoKills;
      const deathsData = deaths.length > 0 ? deaths : demoKills;
      
      if (heatInstanceKills.current) {
        heatInstanceKills.current.setData({ max: 20, data: killsData });
        console.log('Kills heatmap data set with max=3, points:', killsData.length);
      } else {
        console.warn('heatInstanceKills.current is null');
      }
      if (heatInstanceDeaths.current) {
        heatInstanceDeaths.current.setData({ max: 20, data: deathsData });
        console.log('Deaths heatmap data set with max=3, points:', deathsData.length);
      }
    } catch (e) {
      console.error('Heatmap data error:', e);
    }
  }, [raw?.matchData, raw?.puuid, showKills, showDeaths]);

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-4 text-neutral-200">
      {/* PAGE HEADER */}
      <div className="flex items-start gap-4">
        {/* Sticky Agent Portrait (desktop) */}
        <aside className="hidden md:block sticky top-4">
          <div className="w-24 h-24 rounded-xl overflow-hidden border border-neutral-700">
            <img className="w-full h-full object-cover" alt="Agent" src={agentImgSrc} />
          </div>
        </aside>

        {/* Header summary */}
        <header className="flex-1 border border-neutral-800 rounded-xl p-4 bg-[#151822]">
          <div className="flex flex-wrap items-center gap-3 justify-between">
            <h1 className="text-lg font-semibold">{header.mapName} — <span className="text-green-400">{header.scoreA}</span> : <span className="text-red-400">{header.scoreB}</span></h1>
            <div className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">{header.dateLabel}</div>
          </div>
          <p className="text-sm text-neutral-400 mt-1">Mode: {header.mode} • Duration: {header.durationLabel} • Party: {header.partyLabel}</p>
          <p className="mt-1">Agent: <span className="font-semibold">{header.agent}</span> • Role: {header.role} • <span className="text-green-400 font-semibold">Rank Δ: {header.rankDeltaRR >= 0 ? `+${header.rankDeltaRR}` : header.rankDeltaRR} RR</span></p>
        </header>
      </div>

      {/* GLOBAL FILTERS */}
      <section className="border border-neutral-800 rounded-xl p-3 bg-[#151822]">
        <div className="flex flex-wrap gap-3 items-center">
          <label className="text-sm">Half
            <select className="ml-2 bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm">
              <option>All</option>
              <option>Attack</option>
              <option>Defend</option>
            </select>
          </label>
          <label className="text-sm">Side
            <select className="ml-2 bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm">
              <option>Both</option>
              <option>Attack</option>
              <option>Defend</option>
            </select>
          </label>
          <label className="text-sm">Buy Type
            <select className="ml-2 bg-neutral-900 border border-neutral-700 rounded px-2 py-1 text-sm">
              <option>All</option>
              <option>Eco</option>
              <option>Force</option>
              <option>Full</option>
            </select>
          </label>
          <label className="text-sm">Rounds
            <input type="range" min={1} max={24} defaultValue={24} className="ml-2 align-middle" />
          </label>
        </div>
      </section>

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
          <div className="text-2xl font-bold mt-1">{typeof analysis?.topStats?.impactScore === 'number' ? Math.round(analysis.topStats.impactScore) : '—'}</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">Economy Rating</div>
          <div className="text-2xl font-bold mt-1">{typeof analysis?.topStats?.economyRating === 'number' ? Math.round(analysis.topStats.economyRating) : '—'}</div>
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
            <h3 className="font-semibold">Kill / Death Heatmap</h3>
            <div className="flex gap-2 text-xs">
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={showKills} onChange={(e)=>setShowKills(e.target.checked)} />Kills
              </label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={showDeaths} onChange={(e)=>setShowDeaths(e.target.checked)} />Deaths
              </label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">
                <input type="checkbox" className="accent-white mr-1" checked={showFav} onChange={(e)=>setShowFav(e.target.checked)} />Favorability
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-3">
            {showKills && (<div>
              <div className="text-xs text-neutral-400 mb-1">Kills</div>
              <div
                ref={heatContainerRefKills}
                className="heatmap-container"
                style={{ 
                  width: `${W}px`, 
                  height: `${H}px`, 
                  backgroundImage: `url(${raw?.mapImage || '/vercel.svg'})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center',
                  borderRadius: 8
                }}
              />
            </div>)}
            {showDeaths && (<div>
              <div className="text-xs text-neutral-400 mb-1">Deaths</div>
              <div
                ref={heatContainerRefDeaths}
                className="heatmap-container"
                style={{ 
                  width: `${W}px`, 
                  height: `${H}px`, 
                  backgroundImage: `url(${raw?.mapImage || '/vercel.svg'})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center',
                  borderRadius: 8
                }}
              />
            </div>)}
            {showFav && (<div>
              <div className="text-xs text-neutral-400 mb-1">Favorability (log kill/death density)</div>
              <AscentFavorability
                matchData={raw?.matchData}
                mapImage={raw?.mapImage}
                team={(() => {
                  const players = raw?.matchData?.players || [];
                  const me = players.find((p: any) => p?.puuid === raw?.puuid);
                  return (me?.teamId === 'Red' ? 'Red' : 'Blue') as 'Blue' | 'Red';
                })()}
                width={W}
                height={H}
              />
            </div>)}
          </div>
        </div>
        {/* Entry map */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Entry Duel Locations</h3>
            <div className="flex gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">Attack</span>
              <span className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">Defend</span>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-lg border border-dashed border-neutral-700 grid place-items-center text-neutral-500">
            First-contact dots placeholder
          </div>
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


