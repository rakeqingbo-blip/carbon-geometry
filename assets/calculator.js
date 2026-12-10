(function () {
  "use strict";
  const byId = id => document.getElementById(id);
  const fields = ["shape", "units", "outer", "wall", "width", "thickness", "length", "quantity", "density"];
  const numericDimensions = ["outer", "wall", "width", "thickness", "length"];
  let previousUnits = byId("units").value;
  let summaryText = "";
  function display(value) {
    if (value !== 0 && (Math.abs(value) < 0.0001 || Math.abs(value) >= 1e10)) return value.toExponential(5);
    return value.toLocaleString("en-US", { maximumFractionDigits: 4 });
  }
  function summaryNumber(value) { return Number(value.toPrecision(10)).toString(); }
  function update() {
    const input = Object.fromEntries(fields.map(id => [id, byId(id).value]));
    const isTube = input.shape === "tube";
    document.querySelectorAll(".tube-field").forEach(el => { el.hidden = !isTube; });
    document.querySelectorAll(".sheet-field").forEach(el => { el.hidden = isTube; });
    document.querySelectorAll(".dimension-unit").forEach(el => { el.textContent = input.units; });
    byId("innerResult").hidden = !isTube;
    byId("areaLabel").textContent = isTube ? "Cross-section area" : "Blank face area";
    byId("copyStatus").textContent = "";
    try {
      const r = CarbonGeometry.calculate(input);
      byId("calcError").hidden = true;
      byId("calcResults").hidden = false;
      byId("innerValue").textContent = isTube ? display(r.innerMm / (input.units === "in" ? 25.4 : 1)) + " " + input.units : "—";
      byId("areaValue").textContent = display(r.areaMm2) + " mm²";
      byId("volumeValue").textContent = display(r.volumeCm3) + " cm³";
      byId("totalVolumeValue").textContent = display(r.totalVolumeCm3) + " cm³ (" + display(r.totalVolumeCm3 / 1000) + " L)";
      byId("massValue").textContent = r.massG == null ? "Enter density to estimate" : display(r.massG) + " g / " + display(r.totalMassG) + " g";
      const detail = isTube
        ? `OD: ${input.outer} ${input.units}; Wall: ${input.wall} ${input.units}; ID: ${summaryNumber(r.innerMm / (input.units === "in" ? 25.4 : 1))} ${input.units}`
        : `Width: ${input.width} ${input.units}; Thickness: ${input.thickness} ${input.units}`;
      summaryText = [
        "GLENINO CARBON — NOMINAL GEOMETRY SUMMARY",
        "https://carbon.glenino.com/tube-sheet-calculator",
        "Shape: " + (isTube ? "Round hollow tube" : "Rectangular sheet / plate"), detail,
        `Length: ${input.length} ${input.units}; Pieces: ${r.quantity}`,
        `${isTube ? "Cross-section" : "Blank face"} area: ${summaryNumber(r.areaMm2)} mm²`,
        `Volume per piece: ${summaryNumber(r.volumeCm3)} cm³`,
        `Total volume: ${summaryNumber(r.totalVolumeCm3)} cm³`,
        r.density == null ? "Density: not entered; no mass estimate." : `Entered density: ${r.density} g/cm³\nEstimated mass per piece: ${summaryNumber(r.massG)} g\nEstimated total mass: ${summaryNumber(r.totalMassG)} g`,
        "", "Nominal geometry only. No load, stiffness, buckling, laminate, or certification assessment.",
        "Holes, inserts, coatings, adhesives, and cut allowances are excluded.",
        "RFQ checklist: https://carbon.glenino.com/rfq-checklist",
        "Contact: carbon@glenino.com"
      ].join("\n");
      byId("summary").value = summaryText;
      byId("copySummary").disabled = false;
      byId("downloadSummary").disabled = false;
    } catch (error) {
      byId("calcError").textContent = error.message;
      byId("calcError").hidden = false;
      byId("calcResults").hidden = true;
      summaryText = "";
      byId("summary").value = "Correct the input values to prepare a summary.";
      byId("copySummary").disabled = true;
      byId("downloadSummary").disabled = true;
    }
  }
  byId("geometryForm").addEventListener("submit", event => event.preventDefault());
  byId("geometryForm").addEventListener("input", event => { if (event.target.id !== "units") update(); });
  byId("shape").addEventListener("change", update);
  byId("units").addEventListener("change", () => {
    const units = byId("units").value;
    if (previousUnits !== units) {
      const factor = units === "in" ? 1 / 25.4 : 25.4;
      numericDimensions.forEach(id => {
        const raw = byId(id).value;
        if (raw !== "" && Number.isFinite(Number(raw))) byId(id).value = Number((Number(raw) * factor).toPrecision(13)).toString();
      });
      previousUnits = units;
    }
    update();
  });
  byId("copySummary").addEventListener("click", async () => {
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      byId("copyStatus").textContent = "Summary copied.";
    } catch (_) {
      byId("summary").focus(); byId("summary").select();
      byId("copyStatus").textContent = "Summary selected. Use your browser’s copy command.";
    }
  });
  byId("downloadSummary").addEventListener("click", () => {
    if (!summaryText) return;
    const url = URL.createObjectURL(new Blob([summaryText], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "glenino-carbon-geometry-summary.txt";
    document.body.appendChild(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  update();
})();
