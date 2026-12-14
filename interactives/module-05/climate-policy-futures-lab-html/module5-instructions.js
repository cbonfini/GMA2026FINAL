document.addEventListener("DOMContentLoaded", () => {
  const lab = document.querySelector(".lab");
  if (!lab) return;

  const instructions = document.createElement("section");
  instructions.className = "learner-instructions";
  instructions.setAttribute("aria-labelledby", "m5-instructions-title");
  instructions.innerHTML = `
    <details class="instruction-panel" open>
      <summary id="m5-instructions-title">How to complete this activity</summary>
      <div class="instruction-body">
        <div class="instruction-meta"><span>Estimated time: 10–15 minutes</span><span>One scenario</span><span>Individual activity</span></div>
        <div class="instruction-grid">
          <div><h3>What you will do</h3><ol>
            <li><b>Review the reference range.</b> The activity begins between the World Bank’s 44 million and 216 million scenario reference points.</li>
            <li><b>Move all three policy levers.</b> Test emissions reduction, adaptation investment, and governance capacity at different levels.</li>
            <li><b>Interpret the results.</b> Compare the total pathway and the four regional estimates. Look for which lever produces the largest change.</li>
            <li><b>Write a short reflection.</b> Identify the most influential lever and an institution that would need to act.</li>
            <li><b>Mark the activity complete.</b> Your scenario and completion status will be reported when this activity is launched through the LMS.</li>
          </ol></div>
          <div><h3>Completion requirements</h3><ul class="requirements">
            <li>Adjust each of the three sliders at least once.</li>
            <li>Review both the total and regional results.</li>
            <li>Write a reflection of at least 20 characters.</li>
            <li>Remember: the output illustrates policy relationships; it is not a forecast.</li>
          </ul></div>
        </div>
        <p><b>Saving:</b> Your current slider positions and reflection are saved automatically in this browser. They will not follow you to another browser or device.</p>
      </div>
    </details>`;
  lab.parentNode.insertBefore(instructions, lab);

  const taskPrompt = document.createElement("p");
  taskPrompt.className = "task-prompt";
  taskPrompt.innerHTML = "<b>Directions:</b> Move each policy lever at least once. Then compare the pathway and regional results before completing the reflection.";
  document.querySelector(".controls .hint")?.insertAdjacentElement("afterend", taskPrompt);

  const finish = document.querySelector(".finish");
  const complete = document.getElementById("complete");
  if (!finish || !complete) return;
  const response = document.createElement("label");
  response.className = "reflection-response";
  response.innerHTML = 'Your reflection <textarea id="reflection-text" aria-describedby="reflection-help" placeholder="The most influential lever was… An institution that would need to act is…"></textarea><span class="completion-help" id="reflection-help" role="status"></span>';
  finish.parentNode.insertBefore(response, finish);

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("gm101-module5-progress") || "{}"); } catch (_) {}
  const moved = new Set(saved.moved || []);
  const reflection = document.getElementById("reflection-text");
  reflection.value = saved.reflection || "";
  ["e", "a", "g"].forEach(id => {
    const input = document.getElementById(id);
    if (saved.values?.[id] !== undefined) input.value = saved.values[id];
    input.addEventListener("input", () => { moved.add(id); save(); });
  });
  if (typeof update === "function") update();
  reflection.addEventListener("input", save);

  function save() {
    localStorage.setItem("gm101-module5-progress", JSON.stringify({
      moved: [...moved],
      reflection: reflection.value,
      values: { e: document.getElementById("e").value, a: document.getElementById("a").value, g: document.getElementById("g").value }
    }));
  }

  complete.addEventListener("click", event => {
    const problems = [];
    if (moved.size < 3) problems.push(`adjust all three sliders (${3 - moved.size} remaining)`);
    if (reflection.value.trim().length < 20) problems.push("write a reflection of at least 20 characters");
    if (problems.length) {
      event.preventDefault();
      event.stopImmediatePropagation();
      document.getElementById("reflection-help").textContent = `Before completing, ${problems.join(" and ")}.`;
      (moved.size < 3 ? document.getElementById(["e","a","g"].find(id => !moved.has(id))) : reflection).focus();
    } else {
      document.getElementById("reflection-help").textContent = "Requirements complete.";
      save();
    }
  }, true);

  document.getElementById("reset")?.addEventListener("click", () => {
    moved.clear();
    reflection.value = "";
    document.getElementById("reflection-help").textContent = "";
    localStorage.removeItem("gm101-module5-progress");
  });
});
