document.addEventListener("DOMContentLoaded", () => {
  const stepTwo = document.querySelector('.step[data-step="2"]');
  const lenses = stepTwo?.querySelector(".lenses");
  if (!stepTwo || !lenses) return;

  const guided = document.createElement("section");
  guided.className = "guided-builder";
  guided.setAttribute("aria-labelledby", "guided-title");
  guided.innerHTML = `
    <h3 id="guided-title">Build a starting claim</h3>
    <p>Choose one option in each list. Use the generated sentence as a hypothesis to test—not as your final answer.</p>
    <div class="choice-grid">
      <label for="gap-choice">Primary protection gap
        <select id="gap-choice">
          <option value="">Select a gap</option>
          <option value="narrow eligibility or exclusion rules">Eligibility or exclusions</option>
          <option value="procedural barriers to a full and fair assessment">Procedural access</option>
          <option value="unequal access to legal representation and information">Representation access</option>
          <option value="inconsistent or delayed decisions">Consistency and timeliness</option>
          <option value="limited access to a durable solution">Durable solutions</option>
        </select>
      </label>
      <label for="evidence-choice">Best evidence type
        <select id="evidence-choice">
          <option value="">Select evidence</option>
          <option value="a statute, treaty provision, or formal policy">Legal text or policy</option>
          <option value="recognition, delay, representation, or resettlement data">Outcome data</option>
          <option value="a documented claim journey or procedural record">Process evidence</option>
          <option value="an expert or civil-society critique">Expert critique</option>
          <option value="a comparison with another asylum system">Comparative evidence</option>
        </select>
      </label>
      <label for="benchmark-choice">Protection benchmark
        <select id="benchmark-choice">
          <option value="">Select a benchmark</option>
          <option value="non-refoulement">Non-refoulement</option>
          <option value="individualized and fair assessment">Individual assessment</option>
          <option value="meaningful access to counsel and information">Representation and information</option>
          <option value="an effective appeal or remedy">Appeal and remedy</option>
          <option value="a realistic pathway to a durable solution">Durable solution</option>
        </select>
      </label>
    </div>
    <div class="claim-builder" role="status" aria-live="polite"><b>Working hypothesis</b><p id="guided-claim">Make three selections to generate a starting claim.</p></div>`;
  stepTwo.insertBefore(guided, lenses);

  const saved = JSON.parse(localStorage.getItem("gm101-module6-guided") || "{}");
  const controls = ["gap-choice", "evidence-choice", "benchmark-choice"];
  controls.forEach(id => {
    const select = document.getElementById(id);
    if (saved[id]) select.value = saved[id];
    select.addEventListener("change", update);
  });

  const summary = document.querySelector(".summary");
  const choiceSummary = document.createElement("article");
  choiceSummary.className = "choice-summary";
  choiceSummary.innerHTML = '<h3>Guided evidence choices</h3><dl><dt>Protection gap</dt><dd id="sum-gap">Not selected</dd><dt>Evidence type</dt><dd id="sum-evidence">Not selected</dd><dt>Benchmark</dt><dd id="sum-benchmark">Not selected</dd></dl>';
  summary?.appendChild(choiceSummary);

  function update() {
    const values = Object.fromEntries(controls.map(id => [id, document.getElementById(id).value]));
    localStorage.setItem("gm101-module6-guided", JSON.stringify(values));
    const systemName = document.querySelector('input[name="system"]:checked')?.closest("label")?.querySelector("b")?.textContent || "This system";
    const ready = controls.every(id => values[id]);
    document.getElementById("guided-claim").textContent = ready
      ? `${systemName} should be evaluated for ${values["gap-choice"]}, using ${values["evidence-choice"]} and judging performance against ${values["benchmark-choice"]}.`
      : "Make three selections to generate a starting claim.";
    document.getElementById("sum-gap").textContent = values["gap-choice"] || "Not selected";
    document.getElementById("sum-evidence").textContent = values["evidence-choice"] || "Not selected";
    document.getElementById("sum-benchmark").textContent = values["benchmark-choice"] || "Not selected";
  }

  document.querySelectorAll('input[name="system"]').forEach(radio => radio.addEventListener("change", update));
  update();
});
