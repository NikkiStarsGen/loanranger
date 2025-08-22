export async function handler(event) {
  const { Blobs } = await import("@netlify/blobs");
  const store = new Blobs({ siteID: process.env.SITE_ID });
  const key = "city-coverage.json";

  if (event.httpMethod === "GET") {
    const data = await store.get(key, { type: "json" });
    return { statusCode: 200, body: JSON.stringify(data || {}) };
  }

  if (event.httpMethod === "POST") {
    try {
      const body = JSON.parse(event.body);
      await store.setJSON(key, body);
      return { statusCode: 200, body: JSON.stringify({ ok: true }) };
    } catch (e) {
      return { statusCode: 400, body: JSON.stringify({ error: e.message }) };
    }
  }

  return { statusCode: 405, body: "Method Not Allowed" };
}