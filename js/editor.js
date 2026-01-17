document.addEventListener("DOMContentLoaded", () => {

  /* LOAD TEMPLATE */
  const selectedTemplate =
    localStorage.getItem("selectedTemplate") || "modern-04";

  fetch(`templates/modern/${selectedTemplate}.html`)
    .then(res => res.text())
    .then(html => {
      document.getElementById("preview").innerHTML = html;
      bindInputs();
    });

  /* TEXT BINDING */
  function bindText(inputId, targetId) {
    const input = document.getElementById(inputId);
    input.addEventListener("input", e => {
      const el = document.getElementById(targetId);
      if (el) el.textContent = e.target.value;
    });
  }

  /* LIST BINDING */
  function bindList(inputId, targetId) {
    const input = document.getElementById(inputId);
    input.addEventListener("input", e => {
      const list = document.getElementById(targetId);
      if (!list) return;
      list.innerHTML = "";
      e.target.value
        .split("\n")
        .filter(l => l.trim())
        .forEach(line => {
          const li = document.createElement("li");
          li.textContent = line;
          list.appendChild(li);
        });
    });
  }

  /* CONNECT EVERYTHING */
  function bindInputs() {
    bindText("nameInput", "name");
    bindText("titleInput", "title");
    bindText("emailInput", "email");
    bindText("profileInput", "profile");

    bindList("experienceInput", "experienceList");
    bindList("educationInput", "educationList");
    bindList("skillsInput", "skillsList");
  }

});
