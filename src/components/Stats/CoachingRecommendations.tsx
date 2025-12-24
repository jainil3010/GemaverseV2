import React, { useState } from "react";
import { ChevronDown, ChevronUp, BookOpen, Target } from "lucide-react";

interface CoachingAdvice {
  id: string;
  area: string;
  advice: string;
  evidence: string[];
  timestamp: string;
}

interface TrainingPlan {
  id: string;
  focus: string;
  drills: string[];
  duration: string;
  frequency: string;
  priority?: string;
  timestamp: string;
}

interface CoachingRecommendationsProps {
  coaching: CoachingAdvice[];
  training: TrainingPlan[];
}

const CoachingRecommendations: React.FC<CoachingRecommendationsProps> = ({ coaching, training }) => {
  const [expandedCoaching, setExpandedCoaching] = useState<Set<string>>(new Set());
  const [expandedTraining, setExpandedTraining] = useState<Set<string>>(new Set());

  const toggleCoaching = (id: string) => {
    const newExpanded = new Set(expandedCoaching);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedCoaching(newExpanded);
  };

  const toggleTraining = (id: string) => {
    const newExpanded = new Set(expandedTraining);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedTraining(newExpanded);
  };

  return (
    <div className="space-y-6">
      {/* Coaching Advice Section */}
      {coaching && coaching.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" />
            Coaching Advice
          </h2>
          <div className="space-y-3">
            {coaching.map((advice) => {
              const isExpanded = expandedCoaching.has(advice.id);
              
              return (
                <div
                  key={advice.id}
                  className="rounded-lg border border-purple-500/30 bg-purple-900/20 p-4"
                >
                  <div
                    className="flex items-start justify-between cursor-pointer"
                    onClick={() => toggleCoaching(advice.id)}
                  >
                    <div className="flex-1">
                      <h3 className="text-purple-300 font-semibold mb-1">{advice.area}</h3>
                      <p className="text-gray-300 text-sm">{advice.advice}</p>
                    </div>
                    <button className="ml-4 text-gray-400 hover:text-white transition-colors">
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && advice.evidence && advice.evidence.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-purple-500/20">
                      <h4 className="text-gray-400 text-xs font-medium mb-2">Supporting Evidence:</h4>
                      <div className="flex flex-wrap gap-2">
                        {advice.evidence.map((ev, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs"
                          >
                            {ev}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Training Plans Section */}
      {training && training.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-cyan-400" />
            Training Plans
          </h2>
          <div className="space-y-3">
            {training.map((plan) => {
              const isExpanded = expandedTraining.has(plan.id);
              
              return (
                <div
                  key={plan.id}
                  className="rounded-lg border border-cyan-500/30 bg-cyan-900/20 p-4"
                >
                  <div
                    className="flex items-start justify-between cursor-pointer"
                    onClick={() => toggleTraining(plan.id)}
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-cyan-300 font-semibold">{plan.focus}</h3>
                        {plan.priority && (
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            plan.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                            plan.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                            'bg-gray-500/20 text-gray-300'
                          }`}>
                            {plan.priority.toUpperCase()}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <span>⏱️ {plan.duration}</span>
                        <span>📅 {plan.frequency}</span>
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

                  {isExpanded && plan.drills && plan.drills.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-cyan-500/20">
                      <h4 className="text-gray-400 text-sm font-medium mb-2">Drills:</h4>
                      <ul className="space-y-2">
                        {plan.drills.map((drill, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-gray-300 text-sm">
                            <span className="text-cyan-400 mt-1">•</span>
                            <span>{drill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(!coaching || coaching.length === 0) && (!training || training.length === 0) && (
        <div className="text-center py-8 text-gray-400">
          <p>No coaching recommendations available yet.</p>
        </div>
      )}
    </div>
  );
};

export default CoachingRecommendations;

