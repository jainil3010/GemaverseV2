import React from "react";

const PostAnalysis = ({ overview }: { overview?: any }) => {
  const agentImgSrc = (overview?.topAgents && Array.isArray(overview.topAgents) && overview.topAgents[0]?.agentImages?.displayIcon) ||
    "https://media.valorant-api.com/agents/f94c3b30-42be-e959-889c-5aa313dba261/displayicon.png";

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
            <h1 className="text-lg font-semibold">Ascent — <span className="text-green-400">13</span> : <span className="text-red-400">9</span></h1>
            <div className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700">22 Sep 2025</div>
          </div>
          <p className="text-sm text-neutral-400 mt-1">Mode: Unrated • Duration: 41:22 • Party: 3/5</p>
          <p className="mt-1">Agent: <span className="font-semibold">Jett</span> • Role: Duelist • <span className="text-green-400 font-semibold">Rank Δ: +18 RR</span></p>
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
          <div className="text-2xl font-bold mt-1">24 / 18 / 6</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">HS% / ADR</div>
          <div className="text-2xl font-bold mt-1">31% / 153</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">Impact Score</div>
          <div className="text-2xl font-bold mt-1">72</div>
        </div>
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4 text-center">
          <div className="text-neutral-400 text-sm">Economy Rating</div>
          <div className="text-2xl font-bold mt-1">68</div>
        </div>
      </section>

      {/* ROUND TIMELINE */}
      <section className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-semibold">Round Timeline</h2>
          <div className="text-xs text-neutral-400">Legend: <span className="ml-2">★ clutch</span> <span className="ml-2">⚡ entry</span> <span className="ml-2">✚ multi</span> <span className="ml-2">$ buy</span></div>
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {Array.from({ length: 24 }, (_, idx) => {
            const i = idx + 1;
            const isLoss = i % 3 === 0;
            return (
              <div
                key={i}
                className={`w-9 h-9 flex items-center justify-center rounded text-xs select-none ${isLoss ? 'bg-red-600' : 'bg-green-600'}`}
                title={`Round ${i}`}
              >
                {isLoss ? 'L' : 'W'}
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
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700"><input type="checkbox" className="accent-white mr-1" defaultChecked />Kills</label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700"><input type="checkbox" className="accent-white mr-1" />Deaths</label>
              <label className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs bg-neutral-800 border border-neutral-700"><input type="checkbox" className="accent-white mr-1" />Trades</label>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-lg border border-dashed border-neutral-700 grid place-items-center text-neutral-500">
            Map heatmap placeholder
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
              <div className="text-xl font-semibold">43%</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">First deaths</div>
              <div className="text-xl font-semibold">8</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Trade efficiency</div>
              <div className="text-xl font-semibold">71%</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Clutch win rate</div>
              <div className="text-xl font-semibold">3/10</div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3 col-span-2">
              <div className="text-neutral-400">Multi-kill rounds</div>
              <div className="text-xl font-semibold">9</div>
            </div>
          </div>
        </div>
        {/* Ability usage */}
        <div className="bg-[#1a1d24] border border-neutral-800 rounded-xl p-4">
          <h3 className="font-semibold mb-3">Ability Usage (Agent)</h3>
          <div className="space-y-3 text-sm">
            {/* Simple bar rows */}
            <div>
              <div className="flex justify-between"><span>Q</span><span>1.1 casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: '55%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>E</span><span>0.9 casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: '45%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>C</span><span>0.6 casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: '30%' }} /></div>
            </div>
            <div>
              <div className="flex justify-between"><span>X</span><span>0.2 casts/round</span></div>
              <div className="h-2 bg-neutral-800 rounded"><div className="h-2 bg-neutral-300 rounded" style={{ width: '10%' }} /></div>
            </div>
            <div className="text-neutral-400">Flash hit rate: <span className="text-neutral-200">54%</span> • Smokes uptime: <span className="text-neutral-200">62%</span> • Utility assists: <span className="text-neutral-200">5</span></div>
            <div className="text-xs italic text-neutral-400">AI note: Delay re-smoke on B Main by ~4s.</div>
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
              <div className="mt-1">Eco <span className="font-semibold">22%</span></div>
              <div>Force <span className="font-semibold">38%</span></div>
              <div>Full <span className="font-semibold">64%</span></div>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="text-neutral-400">Bad buys flagged</div>
              <ul className="list-disc list-inside mt-1">
                <li>R9 force → lost</li>
                <li>R13 hero buy</li>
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
          <div className="text-sm"><span className="text-neutral-400">Playstyle:</span> <span className="font-semibold">Aggressive Entry (0.72)</span></div>
          <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="font-semibold mb-1">Strengths</div>
              <ul className="list-disc list-inside text-neutral-300">
                <li>Early duels</li>
                <li>Site entries</li>
                <li>Trades</li>
              </ul>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3">
              <div className="font-semibold mb-1">Focus</div>
              <ul className="list-disc list-inside text-neutral-300">
                <li>Post‑plant spacing</li>
                <li>Re‑peek control</li>
                <li>Force‑buy discipline</li>
              </ul>
            </div>
            <div className="bg-[#151a21] border border-neutral-800 rounded-lg p-3 col-span-2">
              <div className="font-semibold mb-1">Next‑match goals</div>
              <ol className="list-decimal list-inside text-neutral-300">
                <li>Vary B‑site hold by 2 angles.</li>
                <li>Save on 9/13 if team avg &lt; 3.8k.</li>
                <li>Flash before swing ≥70% of entries.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER NOTE */}
      <footer className="text-xs text-neutral-500 pt-2">
        *Impact Score = weighted(Entry, Trades, Clutch, ADR, Utility). Expose weight editor.
      </footer>
    </div>
  );
};

export default PostAnalysis;


