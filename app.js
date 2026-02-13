const state = {
  relation: 60,
  gauge: 45,
};

const dom = {
  relationText: document.getElementById("relation-text"),
  gaugeFill: document.getElementById("gauge-fill"),
  chatLog: document.getElementById("chat-log"),
  chatForm: document.getElementById("chat-form"),
  chatText: document.getElementById("chat-text"),
};

function init() {
  renderStatus();
  addMessage("bot", "오빠, 뭐해? 바빠? 😋", "오전 10:23");
  dom.chatForm.addEventListener("submit", onSend);
}

function onSend(e) {
  e.preventDefault();
  const text = dom.chatText.value.trim();
  if (!text) return;

  addMessage("user", text, nowLabel());
  dom.chatText.value = "";

  setTimeout(() => {
    const reply = makeReply(text);
    addMessage("bot", reply, nowLabel());
    updateRelation(text);
  }, 320);
}

function updateRelation(text) {
  if (text.includes("고마") || text.includes("좋아")) state.relation = Math.min(100, state.relation + 2);
  if (text.includes("싫") || text.includes("짜증")) state.relation = Math.max(0, state.relation - 3);
  renderStatus();
}

function renderStatus() {
  const label = state.relation >= 70 ? "매우 호감" : state.relation >= 50 ? "호감" : "보통";
  dom.relationText.textContent = `관계: ${label} (${state.relation}%)`;
  dom.gaugeFill.style.width = `${state.gauge}%`;
}

function addMessage(role, text, time) {
  const row = document.createElement("article");
  row.className = `row ${role}`;

  const bubble = document.createElement("div");
  bubble.className = `bubble ${role}`;
  bubble.textContent = text;

  const timeEl = document.createElement("small");
  timeEl.className = "time";
  timeEl.textContent = time;

  row.appendChild(bubble);
  row.appendChild(timeEl);
  dom.chatLog.appendChild(row);
  dom.chatLog.scrollTop = dom.chatLog.scrollHeight;
}

function makeReply(text) {
  if (text.includes("바빠")) return "응 나 좀 바쁜데, 너랑은 얘기할 수 있어 ㅇㅇ";
  if (text.includes("밥")) return "밥 아직! 같이 먹으러 갈래?";
  if (text.includes("왜")) return "갑자기 왜? 무슨 일 있어?";
  return "오? 답장 고마워 😊";
}

function nowLabel() {
  const d = new Date();
  const period = d.getHours() >= 12 ? "오후" : "오전";
  const hour = d.getHours() % 12 || 12;
  const minute = String(d.getMinutes()).padStart(2, "0");
  return `${period} ${hour}:${minute}`;
}

init();
