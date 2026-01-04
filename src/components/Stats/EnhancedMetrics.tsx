import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface EnhancedMetricsProps {
  metrics: {
    openingDuels?: any;
    trades?: any;
    clutches?: any;
    economy?: any;
    plantTiming?: any;
    postPlant?: any;
  };
}

const EnhancedMetrics: React.FC<EnhancedMetricsProps> = ({ metrics }) => {
  const renderMetricCard = (
    title: string,
    value: string | number,
    benchmark?: number,
    unit: string = '',
    higherIsBetter: boolean = true
  ) => {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    const isGood = benchmark !== undefined
      ? (higherIsBetter ? numValue >= benchmark : numValue <= benchmark)
      : null;
    
    const trendIcon = isGood === null ? null : isGood ? (
      <TrendingUp className="w-4 h-4 text-green-400" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-400" />
    );

    return (
      <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
          {trendIcon}
        </div>
        <p className="text-white text-2xl font-bold">
          {typeof value === 'number' 
            ? (unit === 's' 
                ? value.toFixed(1) 
                : unit === '%' 
                  ? value.toFixed(1) 
                  : value.toFixed(2))
            : value}{unit}
        </p>
        {benchmark !== undefined && (
          <p className="text-gray-500 text-xs mt-1">
            Benchmark: {benchmark.toFixed(2)}{unit}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Opening Duels */}
      {metrics.openingDuels && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Opening Duels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Opening Duel Win Rate',
              metrics.openingDuels.openingDuelWinRate || 0,
              55,
              '%'
            )}
            {renderMetricCard(
              'Entry Kills',
              metrics.openingDuels.entryKills || 0
            )}
            {renderMetricCard(
              'Entry Kill Win Rate',
              metrics.openingDuels.entryKillWinRate || 0,
              60,
              '%'
            )}
          </div>
        </div>
      )}

      {/* Trades */}
      {metrics.trades && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Trades</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Trade Success Rate',
              metrics.trades.tradeSuccessRate || 0,
              60,
              '%'
            )}
            {renderMetricCard(
              'Successful Trades',
              metrics.trades.successfulTrades || 0
            )}
            {metrics.trades.averageSpacing && renderMetricCard(
              'Average Spacing',
              metrics.trades.averageSpacing,
              undefined,
              ' units'
            )}
          </div>
        </div>
      )}

      {/* Clutches */}
      {metrics.clutches && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Clutches</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Overall Clutch Win Rate',
              metrics.clutches.overallClutchWinRate || 0,
              30,
              '%'
            )}
            {renderMetricCard(
              'Total Clutches',
              metrics.clutches.totalClutches || metrics.clutches.clutches?.length || 0
            )}
            {metrics.clutches.clutchStats && (
              <div className="bg-[#1A1A27] rounded-lg p-4 border border-gray-700">
                <h3 className="text-gray-400 text-sm font-medium mb-3">By Situation</h3>
                <div className="space-y-2">
                  {Object.entries(metrics.clutches.clutchStats).map(([situation, stats]: [string, any]) => (
                    <div key={situation} className="flex justify-between text-sm">
                      <span className="text-gray-300">{situation}</span>
                      <span className="text-white font-medium">
                        {stats.total > 0 ? ((stats.won / stats.total) * 100).toFixed(1) : 0}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Economy */}
      {metrics.economy && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Economy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Economy Efficiency',
              metrics.economy.economyEfficiency ? (metrics.economy.economyEfficiency * 1000) : 0,
              0.15,
              ' wins/1000 credits'
            )}
            {renderMetricCard(
              'Average Spent',
              metrics.economy.averageSpent || 0,
              undefined,
              ' credits'
            )}
            {renderMetricCard(
              'Full Buy Win Rate',
              metrics.economy.fullBuyWinRate || 0,
              65,
              '%'
            )}
          </div>
        </div>
      )}

      {/* Plant Timing */}
      {metrics.plantTiming && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Plant Timing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Plant Success Rate',
              metrics.plantTiming.plantSuccessRate || 0,
              65,
              '%'
            )}
            {renderMetricCard(
              'Average Plant Time',
              metrics.plantTiming.averagePlantTime ? Number((metrics.plantTiming.averagePlantTime / 1000).toFixed(1)) : 0,
              undefined,
              's'
            )}
            {renderMetricCard(
              'Site A Preference',
              metrics.plantTiming.sitePreference || 0,
              undefined,
              '%'
            )}
          </div>
        </div>
      )}

      {/* Post-Plant */}
      {metrics.postPlant && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Post-Plant</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {renderMetricCard(
              'Post-Plant Win Rate',
              metrics.postPlant.postPlantWinRate || 0,
              65,
              '%'
            )}
            {renderMetricCard(
              'Retake Success Rate',
              metrics.postPlant.retakeSuccessRate || 0,
              40,
              '%'
            )}
            {metrics.postPlant.averageRetakeTime && renderMetricCard(
              'Average Retake Time',
              Number((metrics.postPlant.averageRetakeTime / 1000).toFixed(1)),
              undefined,
              's'
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EnhancedMetrics;

