export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,X-MBX-APIKEY");
  if (req.method === "OPTIONS") return res.status(200).end();
  const url = "https://testnet.binance.vision" + req.url.replace("/api/proxy", "");
  const response = await fetch(url, {
    method: req.method,
    headers: { "X-MBX-APIKEY": req.headers["x-mbx-apikey"] || "", "Content-Type": "application/json" },
    body: req.method !== "GET" ? JSON.stringify(req.body) : undefined,
  });
  const data = await response.json();
  res.status(response.status).json(data);
}
