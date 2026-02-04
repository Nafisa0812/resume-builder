import { resumeData } from "./resumeModel.js";

const KEY = "resumeData";

export function saveResume() {
  localStorage.setItem(KEY, JSON.stringify(resumeData));
}

export function loadResume() {
  const saved = localStorage.getItem(KEY);
  if (saved) {
    Object.assign(resumeData, JSON.parse(saved));
  }
}
