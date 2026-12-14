document.addEventListener("DOMContentLoaded", () => {
  const lab = document.querySelector(".lab");
  const controlsTitle = document.querySelector(".controls h2");
  const skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#interactive";
  skip.textContent = "Skip to interactive";
  document.body.prepend(skip);

  if (lab && controlsTitle) {
    lab.id = "interactive";
    lab.tabIndex = -1;
    controlsTitle.id = "interactive-title";
    lab.setAttribute("aria-labelledby", "interactive-title");
  }

  const names = {
    e: ["Emissions reduction", "Delayed", "Accelerating", "Rapid"],
    a: ["Adaptation investment", "Minimal", "Targeted", "Ambitious"],
    g: ["Governance capacity", "Fragile", "Mixed", "Strong"]
  };
  const setRangeText = (input) => {
    const [label, low, mid, high] = names[input.id];
    const value = Number(input.value);
    const description = value < 34 ? low : value < 67 ? mid : high;
    input.setAttribute("aria-label", label);
    input.setAttribute("aria-valuetext", `${description}, ${value} percent`);
  };
  document.querySelectorAll('input[type="range"]').forEach((input) => {
    setRangeText(input);
    input.addEventListener("input", () => setRangeText(input));
  });

  const meter = document.querySelector(".meter");
  const projection = document.getElementById("projection");
  if (meter) meter.setAttribute("role", "img");
  const announceMeter = () => meter?.setAttribute("aria-label", `Projected ${projection?.textContent || ""} million internal climate migrants, on a reference range from 44 million to 216 million`);
  document.querySelectorAll('input[type="range"]').forEach(input => input.addEventListener("input", announceMeter));
  announceMeter();
  document.querySelectorAll(".track").forEach(track => track.setAttribute("aria-hidden", "true"));
  document.querySelector(".finish")?.setAttribute("role", "status");
});
