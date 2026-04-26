const vscode = acquireVsCodeApi();

const chat = document.getElementById("chat");
const input = document.getElementById("input");
const sendBtn = document.getElementById("send");

sendBtn.addEventListener("click", sendMessage);

function sendMessage() {
  const text = input.value.trim();
  console.log("📤 Sending:", text);
  if (!text) return;

  addMessage(text, "user");

  vscode.postMessage({
    type: "ask",
    value: text
  });

  input.value = "";
}

function addMessage(text, type) {
  const msg = document.createElement("div");
  msg.className = `message ${type}`;
  msg.textContent = text;
  chat.appendChild(msg);

  chat.scrollTop = chat.scrollHeight;
}

window.addEventListener("message", (event) => {
  const msg = event.data;

  if (msg.type === "response") {
    addMessage(msg.value, "ai");
  }
});