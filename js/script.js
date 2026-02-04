let resumeData = {
  name: "Nafisa Master",
  summary: "Product-focused developer with experience building web applications.",
  experience: [
    {
      role: "Frontend Developer",
      company: "Freelance",
      bullets: [
        "Built responsive user interfaces using HTML, CSS, and JavaScript.",
        "Collaborated with designers to improve usability."
      ]
    }
  ]
};

document.querySelectorAll('[contenteditable="true"]').forEach(el => {
  el.addEventListener('input', () => {
    const path = el.dataset.field;
    updateResumeData(path, el.innerText);
    console.log(resumeData); // for testing
  });
});

function updateResumeData(path, value) {
  const keys = path.split('.');
  let obj = resumeData;

  for (let i = 0; i < keys.length - 1; i++) {
    obj = obj[keys[i]];
  }

  obj[keys[keys.length - 1]] = value;
}
