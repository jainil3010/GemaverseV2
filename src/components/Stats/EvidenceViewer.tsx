import React, { useState } from "react";
import { MapPin, Clock, ChevronRight } from "lucide-react";

interface Evidence {
  type: string;
  roundNum: number | null;
  timestamp: number;
  location: any;
  evidence: {
    killData?: any;
    roundData?: any;
    matchData?: any;
  };
}

interface EvidenceViewerProps {
  evidence: Evidence[];
  onRoundSelect?: (roundNum: number) => void;
}

const EvidenceViewer: React.FC<EvidenceViewerProps> = ({ evidence, onRoundSelect }) => {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  if (!evidence || evidence.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No evidence available.</p>
      </div>
    );
  }

  // Group evidence by type
  const evidenceByType: Record<string, Evidence[]> = {};
  for (const ev of evidence) {
    if (!evidenceByType[ev.type]) {
      evidenceByType[ev.type] = [];
    }
    evidenceByType[ev.type].push(ev);
  }

  const filteredEvidence = selectedType
    ? evidenceByType[selectedType] || []
    : evidence;

  const formatTimestamp = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Filter by type */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedType(null)}
          className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
            selectedType === null
              ? 'bg-purple-600 text-white'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          All ({evidence.length})
        </button>
        {Object.keys(evidenceByType).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
              selectedType === type
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {type.replace(/_/g, ' ')} ({evidenceByType[type].length})
          </button>
        ))}
      </div>

      {/* Evidence list */}
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {filteredEvidence.map((ev, idx) => (
          <div
            key={idx}
            className="rounded-lg border border-gray-700 bg-gray-800/50 p-3 hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded text-xs font-medium">
                    {ev.type.replace(/_/g, ' ')}
                  </span>
                  {ev.roundNum !== null && ev.roundNum !== undefined && (
                    <button
                      onClick={() => onRoundSelect && onRoundSelect(ev.roundNum!)}
                      className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded text-xs font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1"
                    >
                      Round {ev.roundNum}
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-400">
                  {ev.timestamp > 0 && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{formatTimestamp(ev.timestamp)}</span>
                    </div>
                  )}
                  {ev.location && (ev.location.x !== undefined || ev.location.site) && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>
                        {ev.location.site || `(${ev.location.x}, ${ev.location.y})`}
                      </span>
                    </div>
                  )}
                </div>

                {/* Additional evidence details */}
                {ev.evidence.killData && (
                  <div className="mt-2 text-xs text-gray-500">
                    {ev.evidence.killData.killer && (
                      <span>Killer: {ev.evidence.killData.killer.substring(0, 8)}...</span>
                    )}
                    {ev.evidence.killData.victim && (
                      <span className="ml-2">Victim: {ev.evidence.killData.victim.substring(0, 8)}...</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EvidenceViewer;

