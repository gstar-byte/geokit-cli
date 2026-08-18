#!/usr/bin/env node

import https from "node:https";
import http from "node:http";

const args = process.argv.slice(2);
const command = args[0] || "help";
const targetUrl = args[1];

const banner = `
===========================================================
  🚀 GEOKit CLI — Generative Engine Optimization (v0.1.0)
  Web Toolkit: https://geokit.site
===========================================================
`;

function fetchUrl(url) {
  return new Promise((resolve) => {
    try {
      const client = url.startsWith("https") ? https : http;
      client.get(url, { timeout: 8000 }, (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => resolve({ ok: res.statusCode >= 200 && res.statusCode < 400, statusCode: res.statusCode, data }));
      }).on("error", (e) => resolve({ ok: false, error: e.message }));
    } catch (e) {
      resolve({ ok: false, error: e.message });
    }
  });
}

async function runAudit(url) {
  if (!url) {
    console.error("❌ Error: Missing URL.\nUsage: npx @gstar-byte/geokit-cli audit https://yoursite.com");
    process.exit(1);
  }

  const cleanUrl = url.replace(/\/$/, "");
  console.log(`🔍 Auditing ${cleanUrl} for AI Search Engine Readiness...\n`);

  // 1. Check llms.txt
  console.log("1️⃣ Checking /llms.txt endpoint...");
  const llmsRes = await fetchUrl(`${cleanUrl}/llms.txt`);
  const hasLlms = llmsRes.ok;
  console.log(hasLlms ? "   ✅ [PASS] /llms.txt found and accessible!" : "   ⚠️ [WARN] /llms.txt not found (404/error)");

  // 2. Check robots.txt
  console.log("2️⃣ Checking /robots.txt for AI Crawlers...");
  const robotsRes = await fetchUrl(`${cleanUrl}/robots.txt`);
  const hasRobots = robotsRes.ok;
  const hasAiRules = hasRobots && /GPTBot|PerplexityBot|ClaudeBot/i.test(robotsRes.data);
  console.log(hasRobots ? `   ✅ [PASS] /robots.txt found (${hasAiRules ? "Contains explicit AI crawler rules" : "Standard rules"})` : "   ⚠️ [WARN] /robots.txt missing");

  // 3. Score calculation
  let score = 50;
  if (hasLlms) score += 30;
  if (hasAiRules) score += 20;

  console.log(`\n-----------------------------------------------------------`);
  console.log(`📊 AI Search Readiness Score: ${score}/100`);
  console.log(`🌐 Full Audit & Schema Generators: https://geokit.site/tools/ai-readiness-checker`);
  console.log(`-----------------------------------------------------------\n`);
}

async function main() {
  console.log(banner);

  if (command === "audit") {
    await runAudit(targetUrl);
  } else {
    console.log("Commands:");
    console.log("  audit <url>   Audit a website for llms.txt & AI crawler readiness");
    console.log("  help          Show this help message\n");
    console.log("Online Web Utilities:");
    console.log("  - llms.txt Generator:    https://geokit.site/tools/llms-txt-generator");
    console.log("  - AI Robots.txt Builder: https://geokit.site/tools/ai-robots-txt-generator");
    console.log("  - Schema JSON-LD Maker:  https://geokit.site/tools/schema-generator");
    console.log("  - AI Search Grader:      https://geokit.site/tools/ai-search-grader\n");
  }
}

main();
