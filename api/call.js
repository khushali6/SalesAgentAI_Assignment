const fs = require("fs");
const path = require("path");

const PHONE = /^\+[1-9]\d{9,14}$/;
const BASE = "https://api.bolna.ai";

function agents() {
  const file = path.join(__dirname, "..", "bolna", "agents.json");
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  return {
    hi: process.env.BOLNA_AGENT_HI || data.hi,
    en: process.env.BOLNA_AGENT_EN || data.en,
  };
}

function userData(lang, name) {
  return {
    company_name: "Aangan Capital",
    customer_name: name,
    agent_name: "Riya",
    agent_gender: "female",
    language_to_speak: lang === "hi" ? "Hindi" : "English",
    additional_context_from_rag: "",
    timezone: "Asia/Kolkata",
  };
}

async function bolna(method, apiPath, body) {
  const key = process.env.BOLNA_API_KEY;
  if (!key) throw new Error("BOLNA_API_KEY is not set on this deployment.");
  const res = await fetch(BASE + apiPath, {
    method,
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${apiPath} failed with ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") {
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Use POST." });
  }

  const payload = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const name = String(payload.name || "").trim().slice(0, 60);
  const phone = String(payload.phone || "").replace(/[\s-]/g, "");
  const lang = payload.lang;

  if (!name) return res.status(400).json({ error: "Please enter your name." });
  if (!PHONE.test(phone)) {
    return res.status(400).json({ error: "Use international format, e.g. +919876543210." });
  }
  if (lang !== "hi" && lang !== "en") {
    return res.status(400).json({ error: "Choose Hindi or English." });
  }

  try {
    const result = await bolna("POST", "/call", {
      agent_id: agents()[lang],
      recipient_phone_number: phone,
      user_data: userData(lang, name),
    });
    return res.status(200).json({
      ok: true,
      execution_id: result.execution_id || result.id,
      status: result.status,
    });
  } catch (err) {
    return res.status(502).json({ error: `Bolna rejected the call: ${err.message}` });
  }
};
