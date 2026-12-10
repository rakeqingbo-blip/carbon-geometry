/* Nominal geometry only. No material-property database or load model. */
(function (root) {
  "use strict";
  function positive(value, label) {
    const number = Number(value);
    if (!Number.isFinite(number) || number <= 0) throw new Error(label + " must be a positive number.");
    return number;
  }
  function calculate(input) {
    if (!["tube", "sheet"].includes(input.shape)) throw new Error("Choose a supported shape.");
    if (!["mm", "in"].includes(input.units)) throw new Error("Choose millimetres or inches.");
    const factor = input.units === "in" ? 25.4 : 1;
    const lengthMm = positive(input.length, "Length") * factor;
    const quantity = positive(input.quantity, "Number of pieces");
    if (!Number.isSafeInteger(quantity)) throw new Error("Number of pieces must be a whole number.");
    const density = input.density === "" || input.density == null ? null : positive(input.density, "Density");
    let areaMm2, volumeMm3, innerMm = null;
    const dimensions = { lengthMm };
    if (input.shape === "tube") {
      const outerMm = positive(input.outer, "Outer diameter") * factor;
      const wallMm = positive(input.wall, "Wall thickness") * factor;
      innerMm = outerMm - 2 * wallMm;
      if (innerMm <= 0) throw new Error("Wall thickness must be less than half the outer diameter for a hollow tube.");
      if (innerMm >= outerMm) throw new Error("The wall is too small relative to the diameter to calculate reliably.");
      // Equivalent to pi/4 * (OD^2 - ID^2), avoiding subtraction of near-equal squares.
      areaMm2 = Math.PI * wallMm * (outerMm - wallMm);
      volumeMm3 = areaMm2 * lengthMm;
      Object.assign(dimensions, { outerMm, wallMm, innerMm });
    } else {
      const widthMm = positive(input.width, "Width") * factor;
      const thicknessMm = positive(input.thickness, "Thickness") * factor;
      areaMm2 = widthMm * lengthMm;
      volumeMm3 = areaMm2 * thicknessMm;
      Object.assign(dimensions, { widthMm, thicknessMm });
    }
    const volumeCm3 = volumeMm3 / 1000;
    const totalVolumeCm3 = volumeCm3 * quantity;
    const massG = density == null ? null : volumeCm3 * density;
    const totalMassG = massG == null ? null : massG * quantity;
    const values = [areaMm2, volumeCm3, totalVolumeCm3, ...(massG == null ? [] : [massG, totalMassG])];
    if (values.some(value => !Number.isFinite(value) || value <= 0)) throw new Error("These values exceed the calculator’s numeric range. Check the inputs.");
    return { shape: input.shape, units: input.units, quantity, density, dimensions, innerMm, areaMm2, volumeCm3, totalVolumeCm3, massG, totalMassG };
  }
  const api = Object.freeze({ calculate });
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.CarbonGeometry = api;
})(typeof window === "undefined" ? globalThis : window);
