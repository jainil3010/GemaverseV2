import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import AscentScatter from "./AscentScatter";
import { fetchPostAnalysis, triggerPostAnalysis, fetchValorantContent, apiFetch } from "@/lib/api";
import { useSelector } from "react-redux";
import type { AppState } from "@/utils/store";
import InsightCards from "./InsightCards";
import CoachingRecommendations from "./CoachingRecommendations";
import EnhancedMetrics from "./EnhancedMetrics";
import { 
  Clock, Calendar, Trophy, Target, Zap, Crosshair, TrendingUp, 
  Shield, Sword, Brain, DollarSign, Gamepad2, Map as MapIcon,
  Sparkles, ChevronRight, Activity, BarChart3, Loader2, Star, Plus
} from "lucide-react";

const PostAnalysis = ({ overview, matchId }: { overview?: any; matchId?: string | null }) => {
  const [status, setStatus] = useState<'idle' | 'pending' | 'completed' | 'failed' | 'not_found'>('idle');
  const [analysis, setAnalysis] = useState<any | null>(null);
  const [raw, setRaw] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [aiStats, setAiStats] = useState<any | null>(null);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const userId = useSelector((state: AppState) => state.auth.userId);

  const latestMatchId = useMemo(() => {
    // Use provided matchId if available, otherwise fall back to latest match
    if (matchId) return matchId;
    const list = Array.isArray(overview?.lastMatches) ? overview.lastMatches : [];
    return list.length > 0 ? list[0]?.matchId || null : null;
  }, [overview, matchId]);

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
      } catch (_) {}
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

  // Map ability keys to ability names
  const abilityNameMap = useMemo(() => {
    // Try to get agent ID from multiple sources
    let agentId: string | null = null;
    
    // First try from analysis.player.agentId
    if (analysis?.player?.agentId) {
      agentId = String(analysis.player.agentId);
    }
    // Fallback to raw match data
    else if (playerPuuid && raw?.matchData?.players) {
      const p = raw.matchData.players.find((pl: any) => pl.puuid === playerPuuid);
      agentId = p?.characterId ? String(p.characterId) : null;
    }
    
    // Try using agentAbilities from player object first (most reliable)
    if (analysis?.player?.agentAbilities && Array.isArray(analysis.player.agentAbilities)) {
      const map: Record<string, string> = { Q: 'Q', E: 'E', C: 'C', X: 'X' };
      const slotToKey: Record<string, string> = {
        'Ability1': 'Q',
        'Ability2': 'E',
        'Grenade': 'C',
        'Ultimate': 'X'
      };
      
      for (const ability of analysis.player.agentAbilities) {
        if (ability?.slot && ability?.name) {
          const key = slotToKey[ability.slot];
          if (key) {
            map[key] = ability.name;
          }
        }
      }
      
      // If we found at least one ability name, return the map
      if (Object.values(map).some(name => name !== 'Q' && name !== 'E' && name !== 'C' && name !== 'X')) {
        return map;
      }
    }
    
    // Fallback to contentCharacters lookup
    if (agentId && contentCharacters) {
      const agent = contentCharacters.find((c: any) => String(c?.id || '').toLowerCase() === String(agentId).toLowerCase());
      
      if (agent && Array.isArray(agent.abilities)) {
        const map: Record<string, string> = { Q: 'Q', E: 'E', C: 'C', X: 'X' };
        const slotToKey: Record<string, string> = {
          'Ability1': 'Q',
          'Ability2': 'E',
          'Grenade': 'C',
          'Ultimate': 'X'
        };

        for (const ability of agent.abilities) {
          if (ability?.slot && ability?.displayName) {
            const key = slotToKey[ability.slot];
            if (key) {
              map[key] = ability.displayName;
            }
          }
        }
        
        return map;
      }
    }

    return { Q: 'Q', E: 'E', C: 'C', X: 'X' };
  }, [analysis?.player?.agentId, analysis?.player?.agentAbilities, contentCharacters, playerPuuid, raw?.matchData?.players]);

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

      // Calculate economy rating from multiple factors
      if (metrics.economy) {
        const econ = metrics.economy;
        const factors: number[] = [];
        
        // Factor 1: Weighted win rate by buy type (0-100 scale)
        // This measures how well you perform with different buy types
        if (econ.buyTypeDistribution && (econ.ecoWinRate !== undefined || econ.forceWinRate !== undefined || econ.fullBuyWinRate !== undefined)) {
          const ecoRounds = econ.buyTypeDistribution.eco || 0;
          const forceRounds = econ.buyTypeDistribution.force || 0;
          const fullBuyRounds = econ.buyTypeDistribution.full_buy || 0;
          const totalRounds = ecoRounds + forceRounds + fullBuyRounds;
          
          if (totalRounds > 0) {
            const ecoWeight = ecoRounds / totalRounds;
            const forceWeight = forceRounds / totalRounds;
            const fullBuyWeight = fullBuyRounds / totalRounds;
            
            const weightedWinRate = 
              (econ.ecoWinRate || 0) * ecoWeight +
              (econ.forceWinRate || 0) * forceWeight +
              (econ.fullBuyWinRate || 0) * fullBuyWeight;
            
            if (weightedWinRate > 0) {
              factors.push(weightedWinRate);
            }
          }
        }
        
        // Factor 2: Average remaining credits (normalized to 0-100, where 4000+ = 100)
        // Higher remaining credits = better economy management
        if (typeof econ.averageRemaining === "number" && econ.averageRemaining >= 0) {
          // Normalize: 0 credits = 0, 4000+ credits = 100
          const normalizedRemaining = Math.min(100, Math.max(0, (econ.averageRemaining / 4000) * 100));
          factors.push(normalizedRemaining);
        }
        
        // Factor 3: Economy efficiency (wins per credit spent, scaled better)
        // Typical range: 0.0001-0.0005 wins per credit
        // Scale to 0-100: multiply by 200000 to get reasonable range
        if (typeof econ.economyEfficiency === "number" && econ.economyEfficiency > 0) {
          const scaledEfficiency = Math.min(100, Math.max(0, econ.economyEfficiency * 200000));
          factors.push(scaledEfficiency);
        }
        
        // Average all factors to get final rating (0-100 scale)
        if (factors.length > 0) {
          economyRating = factors.reduce((a, b) => a + b, 0) / factors.length;
        } else {
          // Fallback: use economy efficiency if available, otherwise try to calculate from win rates
          if (typeof econ.economyEfficiency === "number" && econ.economyEfficiency > 0) {
            economyRating = Math.min(100, Math.max(0, econ.economyEfficiency * 200000));
          } else if (econ.fullBuyWinRate !== undefined) {
            // Use full buy win rate as a proxy (most important buy type)
            economyRating = econ.fullBuyWinRate || 0;
          }
        }
      } else if (analysis?.economySummary?.winRateByBuy) {
        // Fallback: calculate from post analysis economy summary
        const winRates = analysis.economySummary.winRateByBuy;
        const rates: number[] = [];
        if (typeof winRates.full === "number") rates.push(winRates.full);
        if (typeof winRates.force === "number") rates.push(winRates.force);
        if (typeof winRates.eco === "number") rates.push(winRates.eco);
        if (rates.length > 0) {
          economyRating = rates.reduce((a, b) => a + b, 0) / rates.length;
        }
      }
    }

    return { ...base, impactScore, economyRating };
  }, [analysis?.topStats, aiStats?.metrics, analysis?.economySummary?.winRateByBuy]);

  const agentImgSrc = useMemo(() => {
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
        return found.displayIcon || found.displayIconSmall || found.killfeedPortrait || found.minimapPortrait || found.fullPortraitV2 || found.fullPortrait || found.bustPortrait || found.background;
      }
    }

    const top = Array.isArray(overview?.topAgents) ? overview.topAgents[0] : null;
    if (top?.agentImages) {
      return top.agentImages.displayIcon || top.agentImages.displayIconSmall || top.agentImages.killfeedPortrait || top.agentImages.minimapPortrait || top.agentImages.fullPortraitV2 || top.agentImages.fullPortrait || top.agentImages.bustPortrait || top.agentImages.background;
    }

    return "https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png";
  }, [contentCharacters, overview?.topAgents, playerPuuid, raw?.matchData?.players]);

  const W = 640, H = 640;
  const [filterKills, setFilterKills] = useState<boolean>(true);
  const [filterDeaths, setFilterDeaths] = useState<boolean>(true);
  const [selectedRounds, setSelectedRounds] = useState<number[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const content = await fetchValorantContent('en-US');
        if (!cancelled) setContentCharacters(Array.isArray(content?.characters) ? content.characters : []);
      } catch (_) {}
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (roundsCount > 0) {
      setSelectedRounds(prev => (prev.length === roundsCount ? prev : Array.from({ length: roundsCount }, (_, i) => i + 1)));
    } else {
      setSelectedRounds([]);
    }
  }, [roundsCount]);

  const sanitizedInsights = useMemo(() => {
    return (aiStats?.insights?.insights || []).map((ins: any) => ({ ...ins, evidence: [] }));
  }, [aiStats]);

  const sanitizedCoaching = useMemo(() => {
    return (aiStats?.insights?.coachingRecommendations || []).map((c: any) => ({ ...c, evidence: [] }));
  }, [aiStats]);

  const trainingPlans = useMemo(() => {
    return aiStats?.insights?.trainingPlans || [];
  }, [aiStats]);

  return (
    <div className="space-y-6">
      {/* Loading State */}
      {(loading || status === 'pending') && (
        <div className="glass-card p-8 text-center">
          <Loader2 className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
          <p className="text-gray-400">Generating AI post-analysis... This may take a few seconds.</p>
        </div>
      )}

      {error && (
        <div className="glass-card p-4 border-red-500/30">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {/* Match Header */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Agent Portrait */}
        <div className="hidden md:block">
          <div className="glass-card p-2 w-24 h-24">
            <Image
              src={agentImgSrc}
              alt="Agent"
              width={96}
              height={96}
              className="w-full h-full object-cover rounded-lg"
            />
          </div>
        </div>

        {/* Match Summary */}
        <div className="flex-1 glass-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <MapIcon className="w-6 h-6 text-cyan-400" />
              <h1 className="text-2xl font-bold">
                {header.mapName} — 
                <span className="text-green-400 ml-2">{header.scoreA}</span>
                <span className="text-gray-400"> : </span>
                <span className="text-red-400">{header.scoreB}</span>
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <span className="glass-card-subtle px-3 py-1 text-xs flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {header.dateLabel}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-400">
            <span className="flex items-center gap-1"><Gamepad2 className="w-4 h-4" /> Mode: {header.mode}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> Duration: {header.durationLabel}</span>
            <span className="flex items-center gap-1"><Target className="w-4 h-4" /> Agent: <span className="text-white font-medium">{header.agent}</span></span>
            <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Role: {header.role}</span>
          </div>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
            <Crosshair className="w-4 h-4" />
            <span>K / D / A</span>
          </div>
          <div className="text-3xl font-bold gradient-text">
            {analysis?.topStats?.kda ? `${analysis.topStats.kda.k}/${analysis.topStats.kda.d}/${analysis.topStats.kda.a}` : '—'}
          </div>
        </div>
        <div className="glass-card p-5 text-center">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
            <Target className="w-4 h-4" />
            <span>HS% / ADR</span>
          </div>
          <div className="text-3xl font-bold text-white">
            {typeof analysis?.topStats?.headshotPercent === 'number' ? `${Math.round(analysis.topStats.headshotPercent)}%` : '—'} / {typeof analysis?.topStats?.adr === 'number' ? Math.round(analysis.topStats.adr) : '—'}
          </div>
        </div>
        <div className="glass-card p-5 text-center border-purple-500/30">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
            <Zap className="w-4 h-4 text-purple-400" />
            <span>Impact Score</span>
          </div>
          <div className="text-3xl font-bold text-purple-400">
            {typeof derivedTopStats?.impactScore === 'number' ? Math.round(derivedTopStats.impactScore) : '—'}
          </div>
        </div>
        <div className="glass-card p-5 text-center border-cyan-500/30">
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm mb-2">
            <DollarSign className="w-4 h-4 text-cyan-400" />
            <span>Economy Rating</span>
          </div>
          <div className="text-3xl font-bold text-cyan-400">
            {typeof derivedTopStats?.economyRating === 'number' ? Math.round(derivedTopStats.economyRating) : '—'}
          </div>
        </div>
      </div>

      {/* Round Timeline */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-purple-400" />
            <h2 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Round Timeline</h2>
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-3">
            <span>★ clutch</span>
            <span>⚡ entry</span>
            <span>✚ multi</span>
            <span>$ buy</span>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-2">
          {(Array.isArray(analysis?.timeline) && analysis.timeline.length > 0
            ? analysis.timeline
            : Array.from({ length: 24 }, (_, idx) => ({ roundNumber: idx + 1, result: (idx + 1) % 3 === 0 ? 'L' : 'W', flags: {} }))
          ).map((r: any) => {
            const isLoss = r.result === 'L';
            const roundNum = r.roundNumber || 0;
            const hasClutch = r.flags?.clutch;
            const hasEntry = r.flags?.entry;
            const hasMulti = r.flags?.multi;
            const buyType = r.flags?.buyType;
            
            return (
              <div
                key={roundNum}
                className={`relative w-12 h-12 flex flex-col items-center justify-center rounded-lg text-xs font-medium select-none transition-all hover:scale-110 ${isLoss ? 'bg-red-500/30 border border-red-500/30' : 'bg-green-500/30 border border-green-500/30'}`}
                title={`Round ${roundNum}${hasClutch ? ' • clutch' : ''}${hasEntry ? ' • entry' : ''}${hasMulti ? ' • multi' : ''}${buyType ? ` • ${buyType}` : ''}`}
              >
                <div className={`text-xs font-bold ${isLoss ? 'text-red-400' : 'text-green-400'}`}>
                  {roundNum}
                </div>
                <div className="flex items-center gap-0.5 mt-0.5">
                  {hasClutch && <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />}
                  {hasEntry && <Zap className="w-2.5 h-2.5 text-purple-400" />}
                  {hasMulti && <Plus className="w-2.5 h-2.5 text-cyan-400" />}
                  {buyType && <DollarSign className="w-2.5 h-2.5 text-gray-400" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Maps & AI Insights Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Heatmap / Scatter */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MapIcon className="w-5 h-5 text-cyan-400" />
              <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Map Analysis</h3>
            </div>
            <div className="flex gap-2 flex-wrap">
              <label className="glass-card-subtle px-2 py-1 text-xs flex items-center gap-1 cursor-pointer">
                <input type="checkbox" className="accent-green-500" checked={filterKills} onChange={(e) => setFilterKills(e.target.checked)} />
                Kills
              </label>
              <label className="glass-card-subtle px-2 py-1 text-xs flex items-center gap-1 cursor-pointer">
                <input type="checkbox" className="accent-red-500" checked={filterDeaths} onChange={(e) => setFilterDeaths(e.target.checked)} />
                Deaths
              </label>
            </div>
          </div>
          
          <div className="mb-4">
            <AscentScatter
              matchData={raw?.matchData}
              mapImage={raw?.mapImage}
              puuid={playerPuuid || ''}
              width={W}
              height={H}
              showKills={filterKills}
              showDeaths={filterDeaths}
              rounds={selectedRounds}
              showLabels={false}
            />
          </div>

          {/* Round Selector */}
          <div>
            <div className="text-xs text-gray-400 mb-2">Select Rounds</div>
            <div className="flex flex-wrap gap-1.5">
              <button
                className="btn-modern-secondary px-3 py-1 text-xs"
                onClick={() => setSelectedRounds(Array.from({ length: roundsCount }, (_, i) => i + 1))}
              >
                All
              </button>
              <button
                className="btn-modern-secondary px-3 py-1 text-xs"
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
                    className={`w-8 h-8 rounded-lg text-xs transition-all ${active ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white' : 'glass-card-subtle text-gray-400 hover:text-white'}`}
                    title={`Round ${n}`}
                  >
                    {n}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">AI Insights</h3>
            </div>
            {aiLoading && (
              <span className="text-xs text-gray-500 flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                Generating...
              </span>
            )}
          </div>
          <InsightCards insights={sanitizedInsights} />
          {!aiLoading && sanitizedInsights.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Brain className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No AI insights yet for this match.</p>
            </div>
          )}
        </div>
      </div>

      {/* Contextual & Ability Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Contextual Performance */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-cyan-400" />
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Contextual Performance</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-1">Entry Success</div>
              <div className="text-2xl font-bold text-green-400">{typeof analysis?.contextual?.entrySuccessPercent === 'number' ? `${Math.round(analysis.contextual.entrySuccessPercent)}%` : '—'}</div>
            </div>
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-1">First Deaths</div>
              <div className="text-2xl font-bold text-red-400">{typeof analysis?.contextual?.firstDeaths === 'number' ? analysis.contextual.firstDeaths : '—'}</div>
            </div>
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-1">Trade Efficiency</div>
              <div className="text-2xl font-bold text-purple-400">{typeof analysis?.contextual?.tradeEfficiencyPercent === 'number' ? `${Math.round(analysis.contextual.tradeEfficiencyPercent)}%` : '—'}</div>
            </div>
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-1">Clutch Win Rate</div>
              <div className="text-2xl font-bold text-cyan-400">{analysis?.contextual?.clutch ? `${analysis.contextual.clutch.won}/${analysis.contextual.clutch.attempts}` : '—'}</div>
            </div>
            <div className="glass-card-subtle p-4 col-span-2">
              <div className="text-gray-400 text-xs mb-1">Multi-kill Rounds</div>
              <div className="text-2xl font-bold text-yellow-400">{typeof analysis?.contextual?.multiKillRounds === 'number' ? analysis.contextual.multiKillRounds : '—'}</div>
            </div>
          </div>
        </div>

        {/* Ability Usage */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-purple-400" />
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Ability Usage</h3>
          </div>
          <div className="space-y-4">
            {['Q', 'E', 'C', 'X'].map((key) => (
              <div key={key}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-white font-medium">{abilityNameMap[key] || key}</span>
                  <span className="text-gray-400">{analysis?.abilityUsage?.[key]?.castsPerRound ?? 0} casts/round</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full transition-all"
                    style={{ width: `${Math.min(100, Math.round((analysis?.abilityUsage?.[key]?.castsPerRound ?? 0) * 50))}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="glass-card-subtle p-3 mt-4 text-xs text-gray-400 space-y-1">
              <div>Flash hit rate: <span className="text-white">{analysis?.abilityUsage?.flashHitRatePercent ?? 0}%</span></div>
              <div>Smokes uptime: <span className="text-white">{analysis?.abilityUsage?.smokesUptimePercent ?? 0}%</span></div>
              <div>Utility assists: <span className="text-white">{analysis?.abilityUsage?.utilityAssists ?? 0}</span></div>
            </div>
            {analysis?.abilityUsage?.aiNote && (
              <div className="text-xs italic text-gray-500 mt-2">
                <Brain className="w-3 h-3 inline mr-1" />
                {analysis.abilityUsage.aiNote}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Economy & Coaching Row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Economy Insights */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5 text-green-400" />
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Economy Insights</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-2">Win Rate by Buy</div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Eco</span><span className="text-cyan-400 font-medium">{analysis?.economy?.winRateByBuy?.eco ?? 0}%</span></div>
                <div className="flex justify-between"><span>Force</span><span className="text-yellow-400 font-medium">{analysis?.economy?.winRateByBuy?.force ?? 0}%</span></div>
                <div className="flex justify-between"><span>Full</span><span className="text-green-400 font-medium">{analysis?.economy?.winRateByBuy?.full ?? 0}%</span></div>
              </div>
            </div>
            <div className="glass-card-subtle p-4">
              <div className="text-gray-400 text-xs mb-2">Bad Buys Flagged</div>
              <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                {(Array.isArray(analysis?.economy?.badBuys) && analysis.economy.badBuys.length > 0) 
                  ? analysis.economy.badBuys.map((b: string, i: number) => <li key={i}>{b}</li>) 
                  : <li className="text-gray-500">None detected</li>}
              </ul>
            </div>
          </div>
          {/* Economy Chart */}
          {(() => {
            const timeline = Array.isArray(analysis?.timeline) ? analysis.timeline : [];
            
            // Get player's team from match data (needed for win/loss detection)
            let playerTeamId: string | null = null;
            if (raw?.matchData?.players && playerPuuid) {
              const players = Array.isArray(raw.matchData.players) ? raw.matchData.players : [];
              const player = players.find((p: any) => p.puuid === playerPuuid);
              playerTeamId = player?.teamId || null;
            }
            
            // Try to get economy data from timeline
            let economyData = timeline
              .map((r: any, idx: number) => {
                // Try multiple paths for economy data
                const economy = r?.raw?.economy || r?.economy || null;
                if (!economy) return null;
                
                // Determine win/loss accurately - always use round results if available
                let result = 'W'; // Default
                if (raw?.matchData?.roundResults && playerTeamId) {
                  const rr = raw.matchData.roundResults[idx];
                  if (rr?.winningTeam) {
                    result = rr.winningTeam === playerTeamId ? 'W' : 'L';
                  } else if (r.result === 'W' || r.result === 'L') {
                    // Fallback to timeline result if round result not available
                    result = r.result;
                  }
                } else if (r.result === 'W' || r.result === 'L') {
                  // Use timeline result if round results not available
                  result = r.result;
                }
                
                return {
                  round: r.roundNumber || r.round || idx + 1,
                  remaining: economy.remaining || economy.remainingCredits || 0,
                  spent: economy.spent || economy.spentCredits || 0,
                  loadoutValue: economy.loadoutValue || economy.value || 0,
                  result
                };
              })
              .filter((d: any) => d !== null && (d.remaining > 0 || d.spent > 0 || d.loadoutValue > 0));
            
            // If no economy data in timeline, try to extract from raw match data
            if (economyData.length === 0 && raw?.matchData?.roundResults && playerPuuid) {
              const roundResults = Array.isArray(raw.matchData.roundResults) ? raw.matchData.roundResults : [];
              
              economyData = roundResults
                .map((rr: any, idx: number) => {
                  const playerStat = Array.isArray(rr?.playerStats) 
                    ? rr.playerStats.find((ps: any) => ps.puuid === playerPuuid)
                    : null;
                  
                  if (!playerStat?.economy) return null;
                  
                  const eco = playerStat.economy;
                  
                  // Determine win/loss: check if winning team matches player's team
                  let result = 'W';
                  if (rr.winningTeam && playerTeamId) {
                    result = rr.winningTeam === playerTeamId ? 'W' : 'L';
                  } else if (rr.winningTeam && playerStat.teamId) {
                    result = rr.winningTeam === playerStat.teamId ? 'W' : 'L';
                  }
                  
                  return {
                    round: idx + 1,
                    remaining: eco.remaining || 0,
                    spent: eco.spent || 0,
                    loadoutValue: eco.loadoutValue || 0,
                    result
                  };
                })
                .filter((d: any) => d !== null && (d.remaining > 0 || d.spent > 0 || d.loadoutValue > 0));
            }

            if (economyData.length === 0) {
              // Try to show a simple visualization based on buy types if available
              const buyTypeData = timeline
                .map((r: any, idx: number) => {
                  const buyType = r?.flags?.buyType || r?.buyType;
                  if (!buyType) return null;
                  
                  // Estimate credits based on buy type
                  const estimatedCredits: Record<string, number> = {
                    'eco': 500,
                    'pistol': 1000,
                    'force': 2500,
                    'full': 4000
                  };
                  
                  return {
                    round: r.roundNumber || r.round || idx + 1,
                    remaining: estimatedCredits[buyType] || 2000,
                    buyType,
                    result: r.result || r.won ? 'W' : 'L'
                  };
                })
                .filter((d: any) => d !== null);
              
              if (buyTypeData.length > 0) {
                const maxRemaining = 5000;
                const chartHeight = 100;
                const chartWidth = 600;
                const padding = 20;
                const plotWidth = chartWidth - padding * 2;
                const plotHeight = chartHeight - padding * 2;
                const stepX = plotWidth / Math.max(buyTypeData.length - 1, 1);

                const points = buyTypeData.map((d: any, idx: number) => {
                  const x = padding + (idx * stepX);
                  const y = padding + plotHeight - (d.remaining / maxRemaining) * plotHeight;
                  return `${x},${y}`;
                }).join(' ');

                return (
                  <div className="mt-4 glass-card-subtle p-4">
                    <div className="flex justify-between items-center mb-2">
                      <div className="text-gray-400 text-xs">Estimated Economy by Buy Type</div>
                      <div className="text-gray-500 text-xs">{buyTypeData.length} rounds</div>
                    </div>
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-24">
                      <defs>
                        <linearGradient id="economyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#9333ea" stopOpacity="0.1" />
                        </linearGradient>
                        <linearGradient id="economyLine" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#9333ea" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                      <polygon
                        fill="url(#economyGradient)"
                        points={`${padding},${padding + plotHeight} ${points} ${padding + plotWidth},${padding + plotHeight}`}
                      />
                      <polyline
                        fill="none"
                        stroke="url(#economyLine)"
                        strokeWidth="2"
                        points={points}
                      />
                      {buyTypeData.map((d: any, idx: number) => {
                        const x = padding + (idx * stepX);
                        const y = padding + plotHeight - (d.remaining / maxRemaining) * plotHeight;
                        return (
                          <circle
                            key={idx}
                            cx={x}
                            cy={y}
                            r="3"
                            fill={d.result === 'W' ? '#22c55e' : '#ef4444'}
                            stroke="rgba(255,255,255,0.5)"
                            strokeWidth="1"
                          />
                        );
                      })}
                    </svg>
                    <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-green-500"></div>
                          <span>Win</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full bg-red-500"></div>
                          <span>Loss</span>
                        </div>
                      </div>
                      <div className="text-gray-400 italic">Estimated from buy types</div>
                    </div>
                  </div>
                );
              }
              
              return (
                <div className="mt-4 glass-card-subtle p-4">
                  <div className="text-gray-400 text-xs mb-2">Economy Over Rounds</div>
                  <div className="text-gray-500 text-xs text-center py-4">No economy data available</div>
                </div>
              );
            }

            const maxRemaining = Math.max(...economyData.map((d: any) => d.remaining), 5000);
            const chartHeight = 100;
            const chartWidth = 600;
            const padding = 20;
            const plotWidth = chartWidth - padding * 2;
            const plotHeight = chartHeight - padding * 2;
            const stepX = plotWidth / Math.max(economyData.length - 1, 1);

            const points = economyData.map((d: any, idx: number) => {
              const x = padding + (idx * stepX);
              const y = padding + plotHeight - (d.remaining / maxRemaining) * plotHeight;
              return `${x},${y}`;
            }).join(' ');

            return (
              <div className="mt-4 glass-card-subtle p-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-gray-400 text-xs">Remaining Credits Over Rounds</div>
                  <div className="text-gray-500 text-xs">
                    Avg: {Math.round(economyData.reduce((sum: number, d: any) => sum + d.remaining, 0) / economyData.length).toLocaleString()} credits
                  </div>
                </div>
                <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-24">
                  <defs>
                    <linearGradient id="economyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#9333ea" stopOpacity="0.1" />
                    </linearGradient>
                    <linearGradient id="economyLine" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#9333ea" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  {[0, 2500, 5000].map((val, i) => {
                    const y = padding + plotHeight - (val / maxRemaining) * plotHeight;
                    return (
                      <g key={i}>
                        <line x1={padding} y1={y} x2={chartWidth - padding} y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                        <text x={padding - 5} y={y + 3} fill="rgba(255,255,255,0.3)" fontSize="8" textAnchor="end">{val.toLocaleString()}</text>
                      </g>
                    );
                  })}
                  {/* Area fill */}
                  <polygon
                    fill="url(#economyGradient)"
                    points={`${padding},${padding + plotHeight} ${points} ${padding + plotWidth},${padding + plotHeight}`}
                  />
                  {/* Line */}
                  <polyline
                    fill="none"
                    stroke="url(#economyLine)"
                    strokeWidth="2"
                    points={points}
                  />
                  {/* Round markers */}
                  {economyData.map((d: any, idx: number) => {
                    const x = padding + (idx * stepX);
                    const y = padding + plotHeight - (d.remaining / maxRemaining) * plotHeight;
                    return (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r="3"
                        fill={d.result === 'W' ? '#22c55e' : '#ef4444'}
                        stroke="rgba(255,255,255,0.5)"
                        strokeWidth="1"
                      />
                    );
                  })}
                </svg>
                <div className="flex justify-between items-center mt-2 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-500"></div>
                      <span>Win</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-red-500"></div>
                      <span>Loss</span>
                    </div>
                  </div>
                  <div>{economyData.length} rounds</div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* AI Coaching */}
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-pink-400" />
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">AI Coaching</h3>
          </div>
          <div className="mb-4">
            <span className="text-gray-400 text-sm">Playstyle: </span>
            <span className="text-white font-semibold">{analysis?.coaching?.playstyleLabel || '—'}</span>
            {typeof analysis?.coaching?.playstyleScore === 'number' && (
              <span className="text-purple-400 ml-1">({analysis.coaching.playstyleScore.toFixed(2)})</span>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card-subtle p-4">
              <div className="text-green-400 text-xs font-medium mb-2 flex items-center gap-1">
                <ChevronRight className="w-3 h-3" />Strengths
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                {(Array.isArray(analysis?.coaching?.strengths) && analysis.coaching.strengths.length > 0) 
                  ? analysis.coaching.strengths.map((s: string, i: number) => <li key={i}>• {s}</li>) 
                  : <li className="text-gray-500">—</li>}
              </ul>
            </div>
            <div className="glass-card-subtle p-4">
              <div className="text-yellow-400 text-xs font-medium mb-2 flex items-center gap-1">
                <ChevronRight className="w-3 h-3" />Focus Areas
              </div>
              <ul className="text-sm text-gray-300 space-y-1">
                {(Array.isArray(analysis?.coaching?.focus) && analysis.coaching.focus.length > 0) 
                  ? analysis.coaching.focus.map((s: string, i: number) => <li key={i}>• {s}</li>) 
                  : <li className="text-gray-500">—</li>}
              </ul>
            </div>
          </div>
          <div className="glass-card-subtle p-4 mt-4">
            <div className="text-cyan-400 text-xs font-medium mb-2 flex items-center gap-1">
              <Trophy className="w-3 h-3" />Next Match Goals
            </div>
            <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
              {(Array.isArray(analysis?.coaching?.nextMatchGoals) && analysis.coaching.nextMatchGoals.length > 0) 
                ? analysis.coaching.nextMatchGoals.map((g: string, i: number) => <li key={i}>{g}</li>) 
                : <li className="text-gray-500">—</li>}
            </ol>
          </div>
        </div>
      </div>

      {/* AI Insights & Coaching Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">AI Analysis</h3>
            </div>
            {aiLoading && <Loader2 className="w-4 h-4 animate-spin text-gray-500" />}
          </div>
          <InsightCards insights={sanitizedInsights} />
        </div>
        <div className="glass-card p-6">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Coaching & Training</h3>
          </div>
          <CoachingRecommendations coaching={sanitizedCoaching} training={trainingPlans} />
        </div>
      </div>

      {/* Enhanced Metrics */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-purple-400" />
          <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider">Enhanced Performance Metrics</h3>
        </div>
        <EnhancedMetrics metrics={aiStats?.metrics || {}} />
      </div>

      {/* Footer */}
      <div className="text-xs text-gray-600 text-center pt-2">
        *Impact Score = weighted(Entry, Trades, Clutch, ADR, Utility)
      </div>
    </div>
  );
};

export default PostAnalysis;
