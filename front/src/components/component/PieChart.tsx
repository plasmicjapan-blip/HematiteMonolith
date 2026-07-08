import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function generateColors(count: number) {
  const colors = [];
  for (let i = 0; i < count; i++) {
    const r = Math.floor(Math.random() * 255);
    const g = Math.floor(Math.random() * 255);
    const b = Math.floor(Math.random() * 255);
    colors.push(`rgba(${r}, ${g}, ${b}, 0.6)`);
  }
  return colors;
}

const labels = ["基礎","躯体","内装","工事進捗","終わり具合"];
const values = [30,20,1,50,80];

export default function PieChart() {
  const data = {
    labels,
    datasets: [
      {
        label: '工程割合',
        data: values,
        backgroundColor: generateColors(values.length),
        borderWidth: 1
      }
    ]
  };

  return <Pie data={data} redraw={false} />;
}
