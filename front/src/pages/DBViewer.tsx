import { useEffect, useState } from "react";
import BulkInsert from "../components/BulkInsert";
import AddDocument from "../components/AddDocument";
import EditDocument from "../components/EditDocument";
import CreateCollection from "../components/CreateCollection";
import UpdateField from "../components/UpdateField";
import {getCollections,getCollection,deleteCollection,deleteDocument} from "../services/db";
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';
import PieChart from "../components/component/PieChart";
import BarChart from "../components/component/BarChart";

export default function DBViewer() {
  const [collections, setCollections] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [data, setData] = useState<any[]>([]);

   useEffect(() => {
    getCollections().then(setCollections);
  }, []);

  async function loadCollection(name: string) {
    setSelected(name);
    const json = await getCollection(name);
    setData(json);
  }

  async function handleDeleteCollection(name: string) {
    if (!window.confirm(`${name} を削除しますか？`)) return;

    await deleteCollection(name);
    const list = await getCollections();
    setCollections(list);

    if (selected === name) {
      setSelected("");
      setData([]);
    }
  }

  async function handleDeleteDoc(collection: string, id: string) {
    await deleteDocument(collection, id);
    loadCollection(collection);
  }

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);


  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        label: 'アクセス数',
        data: [12, 19, 3, 5, 2],
        borderColor: 'rgba(75,192,192,1)',
        backgroundColor: 'rgba(75,192,192,0.2)',
        tension: 0.3
      }
    ]
  };

const chartData2 = {
  labels: ['7/1', '7/2', '7/3', '7/4', '7/5'],
  datasets: [
    {
      label: '工程進捗率',
      data: [10, 20, 35, 50, 65],
      borderColor: 'rgba(75,192,192,1)',
      backgroundColor: 'rgba(75,192,192,0.2)',
      tension: 0.3
    },
    {
      label: '作業人数',
      data: [5, 8, 6, 10, 7],
      borderColor: 'rgba(255,99,132,1)',
      tension: 0.3
    }
  ]
};

  return (
    <div style={{ padding: 20 }}>
       <div style={{ padding: '20px' }}>
      <h2>Dashboard</h2>
      <Line data={chartData2} />
      <Line data={chartData} />
      <PieChart/>
      <BarChart/>
    </div>
      <h2>MongoDB Viewer</h2>
        <a href="http://localhost:5000/db/all">全データ一元してみる。</a>
      <h3>📁 Collections</h3>
      <ul>
        {collections.map(c => (
          <li key={c} style={{ marginBottom: 5 }}>
            <span
              onClick={() => loadCollection(c)}
              style={{ cursor: "pointer", marginRight: 10 }}
            >
              {c}
            </span>

            <button
              style={{ color: "white", background: "red" }}
              onClick={() => handleDeleteCollection(c)}
            >
              削除
            </button>
          </li>
        ))}

      </ul>
      {/* ←ここにテーブルを足す感じ */}
        <CreateCollection onCreated={() => {
        fetch("http://localhost:5000/db/collections")
            .then(res => res.json())
            .then(setCollections);
        }} />
      {selected && (
        <>
          <h3>📄 Documents in: {selected}</h3>

          {/* ドキュメント一覧（ファイル風） */}
          <ul>
  {data.map(doc => (
    <li key={doc._id} style={{ marginBottom: 20 }}>
      <strong>📄 {doc._id}</strong>

      <button
        style={{ marginLeft: 10, color: "white", background: "red" }}
        onClick={() => handleDeleteDoc(selected, doc._id)}
      >
        ドキュメント削除
      </button>

      {/* ← フィールド一覧 */}
      <div style={{ background: "#eee", padding: 10 }}>
        {Object.entries(doc).map(([key, value]) => (
          <div key={key} style={{ marginBottom: 8 }}>
            <strong>{key}</strong>: {JSON.stringify(value)}

            {/* フィールド削除ボタン */}
            {key !== "_id" && (
              <button
                style={{
                  marginLeft: 10,
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "2px 6px",
                  cursor: "pointer"
                }}
                onClick={async () => {
                  await fetch(`http://localhost:5000/db/collections/${selected}/${doc._id}/unset`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ field: key })
                  });
                  loadCollection(selected);
                }}
              >
                削除
              </button>
            )}
          </div>
        ))}
      </div>

      <EditDocument
        collection={selected}
        doc={doc}
        onUpdated={() => loadCollection(selected)}
      />
      <UpdateField
        collection={selected}
        id={doc._id}
        onUpdated={() => loadCollection(selected)}
      />
    </li>
  ))}
</ul>


          {/* ← ここに「書く場所」を表示 */}
          <AddDocument
            collection={selected}
            onAdded={() => loadCollection(selected)}
          />
        </>
      )}
      <BulkInsert
        collection={selected}
        onInserted={() => loadCollection(selected)}
      />
    </div>
  );
}