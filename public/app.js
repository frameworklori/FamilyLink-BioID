const state = {
  families: [],
  members: [],
  consents: [],
  safety: {}
};

document.getElementById("refreshButton").addEventListener("click", load);
document.getElementById("verifyForm").addEventListener("submit", verify);

await load();

async function load() {
  const [families, members, consents, safety] = await Promise.all([
    getJson("/api/families"),
    getJson("/api/members"),
    getJson("/api/consents"),
    getJson("/api/safety")
  ]);
  Object.assign(state, { families, members, consents, safety });
  render();
}

async function verify(event) {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const result = await postJson("/api/verify", Object.fromEntries(form));
  document.getElementById("verifyResult").textContent = JSON.stringify(result, null, 2);
  await load();
}

function render() {
  document.getElementById("safety").innerHTML = Object.entries(state.safety)
    .map(([key, value]) => `<dt>${label(key)}</dt><dd>${value}</dd>`)
    .join("");

  document.getElementById("families").innerHTML = state.families.map((family) => `
    <div class="item">
      <strong>${escapeHtml(family.name)}</strong>
      <div class="muted">${escapeHtml(family.purpose)} · ${family.createdAt}</div>
    </div>
  `).join("");

  document.getElementById("members").innerHTML = state.members.map((member) => `
    <div class="item">
      <strong>${escapeHtml(member.displayName)}</strong>
      <div class="muted">${escapeHtml(member.role)} · biometric: ${escapeHtml(member.biometricStorage)}</div>
    </div>
  `).join("");

  document.getElementById("consents").innerHTML = state.consents.map((consent) => `
    <div class="item">
      <strong>${escapeHtml(consent.type)}</strong>
      <div class="muted">${escapeHtml(consent.reason)} · status: ${escapeHtml(consent.status)}</div>
    </div>
  `).join("");

  document.getElementById("consentSelect").innerHTML = state.consents.map((consent) => `
    <option value="${consent.id}">${consent.type} · ${consent.id.slice(0, 8)}</option>
  `).join("");
}

async function getJson(url) {
  const response = await fetch(url);
  return response.json();
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return response.json();
}

function label(value) {
  return value.replace(/[A-Z]/g, (char) => ` ${char.toLowerCase()}`);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

