
export async function apiRequest(url: string, method = "GET", body?: any) {
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body && { body: JSON.stringify(body) })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || "API Error");
  return data;
}
