import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

import type { ChartData, ChartDataset } from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const labels = ["基礎", "躯体", "内装", "工事進捗", "終わり具合"];
const barValues = [30, 20, 1, 50, 80];
const lineValues = [10, 25, 40, 60, 80];

export default function MixedChart() {
  const datasets: ChartDataset<"bar" | "line", number[]>[] = [
    {
      type: "bar",
      label: "工程割合（棒）",
      data: barValues,
      backgroundColor: "rgba(54, 162, 235, 0.6)",
      borderColor: "rgba(54, 162, 235, 1)",
      borderWidth: 1,
    },
    {
      type: "line",
      label: "進捗推移（折れ線）",
      data: lineValues,
      borderColor: "rgba(255, 99, 132, 1)",
      backgroundColor: "rgba(255, 99, 132, 0.2)",
      tension: 0.3,
    },
  ];

  const data: ChartData<"bar" | "line", number[], string> = {
    labels,
    datasets,
  };

  const options = {
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  };

  return <Chart type="bar" data={data} options={options} />;
}
