document.addEventListener("DOMContentLoaded", () => {
  const progress = document.querySelector(".progress-wrap");
  if (!progress) return;

  const wrapper = document.createElement("section");
  wrapper.className = "learner-instructions";
  wrapper.setAttribute("aria-labelledby", "instructions-title");
  wrapper.innerHTML = `
    <details class="instruction-panel" open>
      <summary id="instructions-title">How to complete this activity</summary>
      <div class="instruction-body">
        <div class="instruction-meta"><span>Estimated time: 20–30 minutes</span><span>Four steps</span><span>Individual activity</span></div>
        <div class="instruction-grid">
          <div>
            <h3>What you will do</h3>
            <ol>
              <li><b>Choose one asylum system.</b> Read its starting orientation before continuing.</li>
              <li><b>Build an evidence record.</b> Use the three guided choices to form a hypothesis, then write evidence and interpretation for each of the four lenses.</li>
              <li><b>Diagnose the protection gap.</b> Allocate exactly 100 points across resources, legal design, and political will. Explain why your leading cause matters most.</li>
              <li><b>Draft the critique.</b> Write a thesis and one priority reform, then select <b>Complete and print</b> to save or print your work as a PDF.</li>
            </ol>
          </div>
          <div>
            <h3>Completion requirements</h3>
            <ul class="requirements">
              <li>Select one of the six systems.</li>
              <li>Use specific evidence from course or authoritative sources.</li>
              <li>Make the diagnosis total exactly 100 points.</li>
              <li>Complete both the thesis and reform fields.</li>
              <li>Do not treat the generated hypothesis as a final answer—test and revise it.</li>
            </ul>
          </div>
        </div>
        <p><b>Saving:</b> Your selections and writing are saved automatically in this browser. They will not follow you to another browser or device. This activity is for policy analysis and does not provide legal advice.</p>
      </div>
    </details>`;
  progress.parentNode.insertBefore(wrapper, progress);

  const directions = {
    1: "Select one system. The blue orientation panel will appear after your selection. Read it, then select Continue.",
    2: "First make the three guided choices. Then add evidence and your interpretation under each lens; do not simply copy the source wording.",
    3: "Move all three sliders until the total is exactly 100. Use the rationale field to explain the relationship among the three causes.",
    4: "Write both required responses. Review the summary, then select Complete and print to open your browser’s print or Save as PDF options."
  };
  document.querySelectorAll(".step").forEach(step => {
    const n = Number(step.dataset.step);
    const intro = step.querySelector(".intro");
    const note = document.createElement("p");
    note.className = "step-direction";
    note.innerHTML = `<b>Directions:</b> ${directions[n]}`;
    if (intro) intro.insertAdjacentElement("afterend", note);
  });
});
