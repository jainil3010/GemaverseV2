import React, { useMemo } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

interface MatchData {
  matchData: {
    matchInfo: {
      gameStartMillis: number;
    };
    [key: string]: any;
  };
  [key: string]: any;
}

interface Props {
  data?: MatchData[];
}

const sampleData: MatchData[] = [
  {
    matchData: {
      matchInfo: { gameStartMillis: Date.now() - 86400000 * 1 },
    },
  },
  {
    matchData: {
      matchInfo: { gameStartMillis: Date.now() - 86400000 * 2 },
    },
  },
  {
    matchData: {
      matchInfo: { gameStartMillis: Date.now() - 86400000 * 3 },
    },
  },
  {
    matchData: {
      matchInfo: { gameStartMillis: Date.now() - 86400000 * 4 },
    },
  },
  {
    matchData: {
      matchInfo: { gameStartMillis: Date.now() - 86400000 * 7 },
    },
  },
];

function getYearWeek(date: Date) {
  const temp = new Date(date.getTime());
  temp.setHours(0, 0, 0, 0);
  temp.setDate(temp.getDate() + 4 - (temp.getDay() || 7));
  const yearStart = new Date(temp.getFullYear(), 0, 1);
  const week = Math.ceil((((temp.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${temp.getFullYear()}-W${week}`;
}

const AIDeepAnalysis: React.FC<Props> = ({ data }) => {

  const displayData = data && data.length ? data : sampleData;
  const weeklyReport = useMemo(() => {
    if (!displayData) return [] as { week: string; matches: number }[];
    const weekMap: Record<string, number> = {};
    displayData.forEach((item) => {

      const d = new Date(item.matchData.matchInfo.gameStartMillis);
      const w = getYearWeek(d);
      weekMap[w] = (weekMap[w] || 0) + 1;
    });
    return Object.entries(weekMap).map(([week, matches]) => ({ week, matches }));
  }, [displayData]);


  const chartData = {
    labels: weeklyReport.map((w) => w.week),
    datasets: [
      {
        label: 'Matches',
        data: weeklyReport.map((w) => w.matches),
        borderColor: '#43E5F1',
        backgroundColor: 'rgba(67,229,241,0.3)',
      },
    ],
  };

  return (
    <div className="mt-8">
      <div className="flex justify-center relative">
        <div className="absolute -top-4 text-[#A3C7D7] text-sm sm:text-lg z-30">
          AI DEEP ANALYSIS
        </div>
        <div className="w-full lg:w-[80%]">
          <div className="bg-[#43E5F1] border-[#43E5F1] border-[1px] custom-shape">
            <div className="bg-[#060709] opacity-[99] custom-shape2 text-white p-4">
              <h3 className="text-center text-sm sm:text-base mb-4">Match-wise Reports</h3>
              <div className="overflow-y-auto max-h-48 mb-6">
                {displayData && displayData.length ? (
                  displayData.map((item, idx) => (

                    <div
                      key={idx}
                      className="flex justify-between text-xs sm:text-sm py-1 border-b border-gray-700"
                    >
                      <span>Match #{idx + 1}</span>
                      <span>
                        {new Date(item.matchData.matchInfo.gameStartMillis).toLocaleString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-center">No Data Available</p>
                )}
              </div>
              <h3 className="text-center text-sm sm:text-base mb-2">Weekly Report</h3>
              {weeklyReport.length ? (
                <div className="h-52">
                  <Line
                    data={chartData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: { legend: { display: false } },
                    }}
                  />
                </div>
              ) : (
                <p className="text-center">No Weekly Data</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIDeepAnalysis;
