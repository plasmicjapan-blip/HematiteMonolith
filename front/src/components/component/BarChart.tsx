import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const labels = ["基礎","躯体","内装","工事進捗","終わり具合"];
const values = [30,20,1,50,80];

export default function BarChart() {
  const data = {
    labels,
    datasets: [
      {
        label: '工程割合（棒）',
        data: values,
        backgroundColor: 'rgba(54, 162, 235, 0.6)',
        borderColor: 'rgba(54, 162, 235, 1)',
        borderWidth: 1
      }
    ]
  };

  const options = {
  scales: {
    x: {
      title: {
        display: true,
        text: '工程名',   // ★ X軸ラベル
        color: '#333',
        font: { size: 14 }
      },
      ticks: {
        color: '#333'
      },
      grid: {
        display: true,
        color: 'rgba(200,200,200,0.3)' // ★ X軸のグリッド線
      }
    },
    y: {
      beginAtZero: true,
      max: 100, // ★ 天井を100に固定
      title: {
        display: true,
        text: '進捗率 (%)',  // ★ Y軸ラベル
        color: '#333',
        font: { size: 14 }
      },
      ticks: {
        color: '#333'
      },
      grid: {
        display: true,
        color: 'rgba(200,200,200,0.3)' // ★ Y軸のグリッド線
      }
    }
  }
};


  return <Bar data={data} options={options} />;
}
