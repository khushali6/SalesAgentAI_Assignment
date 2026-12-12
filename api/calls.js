const fs = require("fs");
const path = require("path");

const BASE = "https://api.bolna.ai";

function agents() {
  const file = path.join(__dirname, "..", "bolna", "agents.json");
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  return {
    hi: process.env.BOLNA_AGENT_HI || data.hi,
    en: process.env.BOLNA_AGENT_EN || data.en,
  };
}

async function bolna(method, apiPath) {
  const key = process.env.BOLNA_API_KEY;
  if (!key) throw new Error("BOLNA_API_KEY is not set on this deployment.");
  const res = await fetch(BASE + apiPath, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${apiPath} failed with ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Use GET." });
  }

  try {
    const out = [];
    for (const [lang, agentId] of Object.entries(agents())) {
      const result = await bolna(
        "GET",
        `/v2/agent/${agentId}/executions?page_number=1&page_size=10`,
      );
      for (const ex of result.data || []) {
        out.push({
          lang,
          id: ex.id,
          status: ex.status,
          created_at: ex.created_at,
          recording_url: (ex.telephony_data || {}).recording_url,
        });
      }
    }
    out.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
    return res.status(200).json({ calls: out });
  } catch (err) {
    return res.status(502).json({ error: err.message });
  }
};
