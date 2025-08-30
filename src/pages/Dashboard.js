
import React, { useEffect, useState } from "react";
import api from "../api";
import { motion } from "framer-motion";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics").then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="text-center mt-10">Loading...</p>;

  const chartData = {
    labels: data.trend.map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: "Scores",
        data: data.trend,
        borderColor: "rgb(99, 102, 241)",
        backgroundColor: "rgba(99, 102, 241, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "rgb(99, 102, 241)"
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        labels: { color: "#111" }
      },
      tooltip: {
        enabled: true
      }
    },
    scales: {
      x: {
        grid: { display: false }
      },
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto p-4"
    >
      <h2 className="text-2xl font-bold mb-4">📊 Analytics</h2>
      <div className="bg-white p-6 rounded-xl shadow">
        <p className="mb-2">
          Average Score: <b>{data.avg_score}</b>
        </p>
        <p className="mb-4">
          Bias count: <b>{data.bias_count}</b>
        </p>
        <Line data={chartData} options={chartOptions} />
      </div>
    </motion.div>
  );
}
