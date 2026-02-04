import { resumeData } from "./resumeModel.js";

export function renderResume() {
  setText("name", resumeData.profile.name);
  setText("title", resumeData.profile.title);
  setText("email", resumeData.profile.email);
  setText("summary", resumeData.profile.summary);

  document.documentElement.style.setProperty(
    "--primary-color",
    resumeData.styles.primaryColor
  );
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}
