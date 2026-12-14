import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const ts = require("../node_modules/typescript");

const gatewayRoot = path.dirname(fileURLToPath(import.meta.url));

function loadDotVars() {
  const varsPath = path.join(gatewayRoot, ".dev.vars");
  const env = { ...process.env };
  if (fs.existsSync(varsPath)) {
    for (const rawLine of fs.readFileSync(varsPath, "utf-8").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq > 0) {
        const k = line.slice(0, eq).trim();
        const v = line.slice(eq + 1).trim();
        if (!env[k]) env[k] = v;
      }
    }
  }
  return env;
}

async function loadCore() {
  const srcPath = path.join(gatewayRoot, "src", "core.ts");
  const source = fs.readFileSync(srcPath, "utf-8");
  const compiled = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const tmpFile = path.join(gatewayRoot, ".core-compiled.mjs");
  fs.writeFileSync(tmpFile, compiled.outputText, "utf-8");
  const mod = await import(`${pathToFileURL(tmpFile).href}?t=${Date.now()}`);
  try {
    fs.unlinkSync(tmpFile);
  } catch {
    // ignore cleanup race
  }
  return mod;
}

const port = Number(process.env.AI_GATEWAY_PORT || 8787);
const runtimeEnv = loadDotVars();
const { handleGatewayRequest } = await loadCore();

const server = http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const bodyBuffer = Buffer.concat(chunks);
  const reqUrl = `http://127.0.0.1:${port}${req.url || "/"}`;

  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) {
    if (typeof v === "string") headers.set(k, v);
  }

  const webReq = new Request(reqUrl, {
    method: req.method || "GET",
    headers,
    body: ["GET", "HEAD"].includes((req.method || "GET").toUpperCase()) ? undefined : bodyBuffer,
  });

  const webRes = await handleGatewayRequest(webReq, runtimeEnv);
  res.statusCode = webRes.status;
  webRes.headers.forEach((value, key) => res.setHeader(key, value));
  const arr = Buffer.from(await webRes.arrayBuffer());
  res.end(arr);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`[ai-gateway] listening on http://127.0.0.1:${port}`);
});
