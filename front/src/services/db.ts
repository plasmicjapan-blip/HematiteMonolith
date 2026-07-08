const BASE = "http://localhost:5000";
// const BASE = (import.meta as any).env?.VITE_API_ORIGIN ?? '';

export async function getCollections() {
  const res = await fetch(`${BASE}/db/collections`);
  return res.json();
}

export async function getCollection(name: string) {
  const res = await fetch(`${BASE}/db/collections/${name}`);
  return res.json();
}

export async function deleteCollection(name: string) {
  return fetch(`${BASE}/db/collections/${name}`, { method: "DELETE" });
}

export async function deleteDocument(collection: string, id: string) {
  return fetch(`${BASE}/db/collections/${collection}/${id}`, { method: "DELETE" });
}

export async function updateDocument(collection: string, id: string, update: any) {
  return fetch(`${BASE}/db/collections/${collection}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(update)
  });
}

export async function bulkInsert(collection: string, docs: any[]) {
  return fetch(`${BASE}/db/collections/${collection}/bulk`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(docs)
  });
}
