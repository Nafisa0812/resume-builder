const aiOutput = document.getElementById("ai-output");
const aiInput = document.getElementById("ai-prompt");
const aiSend = document.getElementById("ai-send");

let selectedText = "";

document.addEventListener("selectionchange", () => {
  const sel = window.getSelection();
  selectedText = sel && sel.toString().trim();
});

aiSend.addEventListener("click", async () => {
  const question = aiInput.value.trim();
  if (!question) return;

  aiOutput.innerHTML += `<div class="ai-msg user">${question}</div>`;

  try {
    const res = await fetch("http://localhost:3001/ai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        context: selectedText
      })
    });

    const data = await res.json();
    aiOutput.innerHTML += `<div class="ai-msg ai">${data.reply}</div>`;
  } catch {
    aiOutput.innerHTML += `<div class="ai-msg ai">AI unavailable</div>`;
  }
});
