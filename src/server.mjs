import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import {
  ConsentTypes,
  Roles,
  createConsentEvent,
  createFamily,
  createMember,
  createPhysicalId,
  createStore,
  resolveIdentityToken,
  safetyChecklist,
  verifyAuthorization
} from "./domain.mjs";
import { accessPolicy, evaluateAccessRequestWithAudit } from "./accessPolicy.mjs";

const PORT = Number(process.env.PORT ?? 8792);
const PUBLIC_DIR = join(process.cwd(), "public");
const store = createStore();
seedDemo(store);

const routes = {
  "GET /api/health": () => ok({ status: "ok", service: "FamilyLink-BioID" }),
  "GET /api/safety": () => ok(safetyChecklist()),
  "GET /api/families": () => ok(store.families),
  "GET /api/members": () => ok(store.members),
  "GET /api/physical-ids": () => ok(store.physicalIds),
  "GET /api/consents": () => ok(store.consentEvents),
  "GET /api/verifications": () => ok(store.verificationLogs),
  "GET /api/audit": () => ok(store.auditLogs),
  "GET /api/access-policy": () => ok(accessPolicy()),
  "POST /api/families": async (req) => ok(createFamily(store, await json(req)), 201),
  "POST /api/members": async (req) => ok(createMember(store, await json(req)), 201),
  "POST /api/physical-ids": async (req) => ok(createPhysicalId(store, await json(req)), 201),
  "POST /api/consents": async (req) => ok(createConsentEvent(store, await json(req)), 201),
  "POST /api/verify": async (req) => ok(verifyAuthorization(store, await json(req)), 201),
  "POST /api/identity/resolve": async (req) => ok(resolveIdentityToken(store, await json(req))),
  "POST /api/access/evaluate": async (req) => ok(evaluateAccessRequestWithAudit(store, await json(req)))
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const route = routes[`${req.method} ${url.pathname}`];
    if (route) {
      return send(res, await route(req));
    }
    if (req.method === "GET") {
      return serveStatic(res, url.pathname);
    }
    send(res, { status: 404, body: { error: "not found" } });
  } catch (error) {
    send(res, { status: 400, body: { error: error.message } });
  }
}).listen(PORT, () => {
  console.log(`FamilyLink-BioID running at http://localhost:${PORT}`);
});

function seedDemo(target) {
  const family = createFamily(target, {
    name: "Demo Family Circle",
    purpose: "humanitarian_identity_misuse_prevention"
  });
  const guardian = createMember(target, {
    familyId: family.id,
    displayName: "Guardian",
    role: Roles.GUARDIAN,
    devicePublicKeyRef: "passkey:guardian-demo"
  });
  const child = createMember(target, {
    familyId: family.id,
    displayName: "Protected Child",
    role: Roles.CHILD,
    guardianMemberId: guardian.id,
    devicePublicKeyRef: "passkey:child-demo"
  });
  createPhysicalId(target, {
    familyId: family.id,
    memberId: child.id,
    objectType: "bracelet",
    objectSerial: "DEMO-CHILD-BRACELET-001",
    identityToken: "demo-token-child-001"
  });
  createConsentEvent(target, {
    familyId: family.id,
    type: ConsentTypes.PICKUP,
    subjectMemberId: child.id,
    approvedByMemberId: guardian.id,
    reason: "Demo pickup authorization",
    expiresAt: new Date(Date.now() + 86400000).toISOString()
  });
}

async function serveStatic(res, pathname) {
  const safePath = pathname === "/" ? "/index.html" : pathname;
  const filePath = join(PUBLIC_DIR, safePath.replace(/^\/+/, ""));
  const data = await readFile(filePath);
  res.writeHead(200, { "content-type": contentType(filePath) });
  res.end(data);
}

async function json(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

function ok(body, status = 200) {
  return { status, body };
}

function send(res, payload) {
  res.writeHead(payload.status, { "content-type": "application/json" });
  res.end(JSON.stringify(payload.body, null, 2));
}

function contentType(filePath) {
  return {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8"
  }[extname(filePath)] ?? "application/octet-stream";
}
