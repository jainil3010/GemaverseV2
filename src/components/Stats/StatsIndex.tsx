import React from "react";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from "chart.js";
import { Radar, Bar, Scatter } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const match = {
  agent: "Sage",
  team: "Blue",
  kills: 20,
  deaths: 15,
  assists: 8,
  abilities: {
    slowOrb: 6,
    barrierOrb: 4,
    heal: 8,
    ultimate: 2,
  },
  killLocations: [
    { x: 10, y: 20 },
    { x: 30, y: 40 },
    { x: 60, y: 10 },
    { x: 80, y: 70 },
  ],
  tips: [
    "Use your healing between rounds.",
    "Wall off common choke points.",
    "Coordinate ultimate with your team.",
  ],
};

const overviewData = {
  labels: ["Kills", "Deaths", "Assists"],
  datasets: [
    {
      label: "Match",
      data: [match.kills, match.deaths, match.assists],
      backgroundColor: "rgba(66, 153, 225, 0.2)",
      borderColor: "rgba(66, 153, 225, 1)",
      borderWidth: 1,
    },
  ],
};

const abilityData = {
  labels: Object.keys(match.abilities),
  datasets: [
    {
      label: "Ability Casts",
      data: Object.values(match.abilities),
      backgroundColor: "rgba(72, 187, 120, 0.5)",
    },
  ],
};

const killScatter = {
  datasets: [
    {
      label: "Kills",
      data: match.killLocations,
      backgroundColor: "rgba(229, 62, 62, 0.8)",
    },
  ],
};

const StatsIndex = () => {
  return (
    <div className="p-4 text-white">
      <h1 className="text-2xl font-bold mb-4">AI Match Stats</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Overview</h2>
        <div className="flex items-center gap-8 flex-wrap">
          <Radar data={overviewData} className="max-w-sm" />
          <ul className="text-sm">
            <li>Agent: {match.agent}</li>
            <li>Team: {match.team}</li>
            <li>Kills: {match.kills}</li>
            <li>Deaths: {match.deaths}</li>
            <li>Assists: {match.assists}</li>
          </ul>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Ability Cast Summary</h2>
        <Bar data={abilityData} className="max-w-md" />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-2">Kill Map</h2>
        <Scatter data={killScatter} className="max-w-md" />
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-2">AI Coach Tips</h2>
        <ul className="list-disc ml-5 text-sm">
          {match.tips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default StatsIndex;
