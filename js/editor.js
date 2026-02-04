const DATA_KEY = "resumeData";

let resumeData = JSON.parse(localStorage.getItem(DATA_KEY)) || {
  name: "",
  title: "",
  contact: "",
  experience: [],
  education: [],
  skills: [],
  theme: {
    color: "#2563eb",
    font: "Inter"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const preview = document.getElementById("preview");

  const templatePath =
    localStorage.getItem("selectedTemplate") ||
    "templates/minimal/minimal-01.html";

  fetch(templatePath)
    .then(res => res.text())
    .then(html => {
      preview.innerHTML = html;
      applyTheme();
      bindEditableFields();
      applyData();
    });
});

/* ---------- DATA BINDING ---------- */

function bindEditableFields() {
  document.querySelectorAll("[contenteditable]").forEach(el => {
    el.addEventListener("input", () => {
      const key = el.dataset.key;
      if (!key) return;

      resumeData[key] = el.innerText;
      saveData();
    });
  });
}

function applyData() {
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.dataset.key;
    if (resumeData[key]) {
      el.innerText = resumeData[key];
    }
  });
}

function saveData() {
  localStorage.setItem(DATA_KEY, JSON.stringify(resumeData));
}

/* ---------- THEME ---------- */

function applyTheme() {
  document.documentElement.style.setProperty(
    "--accent",
    resumeData.theme.color
  );
  document.documentElement.style.fontFamily =
    resumeData.theme.font;
}
