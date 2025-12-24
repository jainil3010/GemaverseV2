import React, { useState } from "react";
import { ChevronDown, ChevronUp, AlertCircle, CheckCircle, Lightbulb } from "lucide-react";

interface Insight {
  id: string;
  title: string;
  description: string;
  type: 'strength' | 'weakness' | 'opportunity';
  priority: 'high' | 'medium' | 'low';
  theme: 'success' | 'warning' | 'info' | 'neutral';
  evidence: string[];
  recommendation: string | null;
  timestamp: string;
}

interface InsightCardsProps {
  insights: Insight[];
}

const InsightCards: React.FC<InsightCardsProps> = ({ insights }) => {
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  const toggleCard = (id: string) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCards(newExpanded);
  };

  const getThemeClasses = (theme: string) => {
    switch (theme) {
      case 'success':
        return 'border-green-500/50 bg-green-900/20';
      case 'warning':
        return 'border-yellow-500/50 bg-yellow-900/20';
      case 'info':
        return 'border-blue-500/50 bg-blue-900/20';
      default:
        return 'border-gray-500/50 bg-gray-900/20';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'strength':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'weakness':
        return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      case 'opportunity':
        return <Lightbulb className="w-5 h-5 text-blue-400" />;
      default:
        return null;
    }
  };

  if (!insights || insights.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <p>No insights available yet. Play more matches to generate insights!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {insights.map((insight) => {
        const isExpanded = expandedCards.has(insight.id);
        
        return (
          <div
            key={insight.id}
            className={`rounded-lg border p-4 transition-all duration-300 ${getThemeClasses(insight.theme)}`}
          >
            <div
              className="flex items-start justify-between cursor-pointer"
              onClick={() => toggleCard(insight.id)}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className="mt-1">{getIcon(insight.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-white font-semibold text-lg">{insight.title}</h3>
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      insight.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                      insight.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {insight.priority.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-300 text-sm">{insight.description}</p>
                  {insight.evidence && insight.evidence.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {insight.evidence.slice(0, 3).map((ev, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs"
                        >
                          {ev}
                        </span>
                      ))}
                      {insight.evidence.length > 3 && (
                        <span className="px-2 py-1 bg-gray-500/20 text-gray-400 rounded text-xs">
                          +{insight.evidence.length - 3} more
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <button className="ml-4 text-gray-400 hover:text-white transition-colors">
                {isExpanded ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
            </div>

            {isExpanded && (
              <div className="mt-4 pt-4 border-t border-gray-700/50">
                {insight.evidence && insight.evidence.length > 0 && (
                  <div className="mb-4">
                    <h4 className="text-gray-400 text-sm font-medium mb-2">Evidence:</h4>
                    <div className="flex flex-wrap gap-2">
                      {insight.evidence.map((ev, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-purple-500/20 text-purple-300 rounded-md text-sm"
                        >
                          {ev}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {insight.recommendation && (
                  <div>
                    <h4 className="text-gray-400 text-sm font-medium mb-2">Recommendation:</h4>
                    <p className="text-gray-300 text-sm leading-relaxed">{insight.recommendation}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default InsightCards;

