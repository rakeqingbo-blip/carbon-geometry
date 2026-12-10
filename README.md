# Glenino Carbon Geometry Calculator

A small, dependency-free calculator for nominal round-tube and rectangular-sheet geometry.

**[Use the calculator](https://carbon.glenino.com/tube-sheet-calculator)**

## What it does

- Round tubes: derive inside diameter, calculate annular cross-section area and material volume.
- Rectangular sheets: calculate blank face area and material volume.
- Convert entered dimensions between millimetres and inches.
- Estimate per-piece and total mass using a density entered by the user. No default material density is assumed.
- Validate positive dimensions, hollow-tube geometry, whole-number quantities, and numeric range.
- Copy or download a plain-text dimensional summary. No signup or automatic enquiry submission.

Calculations run in the browser. The tool does not send entered dimensions to a server.

## Run locally

There are no dependencies or build steps. Open `index.html` in a browser, or serve this directory:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080`. Clipboard support depends on browser permissions; selecting and copying the summary manually remains available.

## Test

With Node.js installed:

```sh
node test.cjs
```

The test script runs 30 formula and input-validation checks, including independent tube/sheet examples, mm/in equivalence, missing density, invalid dimensions, invalid quantities, overflow, and quantity scaling.

## Formula reference

For dimensions in mm:

```text
Tube inside diameter = OD - 2 × wall
Tube cross-section area = π/4 × (OD² - ID²)
Tube material volume = cross-section area × length
Sheet material volume = width × length × thickness
Volume in cm³ = volume in mm³ / 1000
Mass in g = volume in cm³ × entered density in g/cm³
1 inch = 25.4 mm exactly
```

The implementation uses the equivalent `π × wall × (OD - wall)` tube area expression to avoid subtracting nearly equal squares.

A 20 mm OD, 2 mm wall, 1,000 mm long tube has about 113.0973 cm³ material volume. At an **example input** density of 1.60 g/cm³, mass is about 180.9557 g. A 100 × 200 × 2 mm sheet has 40 cm³ volume and 64 g estimated mass at the same example density.

## Limits and project status

This is a nominal geometry utility, not a laminate-analysis or structural-design tool. It does not determine strength, stiffness, allowable load, buckling, or certification. It excludes holes, inserts, coatings, adhesives, tolerances, and cutting allowances. Use the actual material documentation for density.

Version 1.0 was released on December 10, 2026. There is no independent validation or established adoption history claimed. Formula tests and browser checks accompany the initial release.

## Related buyer resources

- [Carbon fiber RFQ checklist and worksheet](https://carbon.glenino.com/rfq-checklist)
- [Carbon fiber tube sourcing guide](https://carbon.glenino.com/carbon-fiber-tubes)
- [Carbon fiber sheet sourcing guide](https://carbon.glenino.com/carbon-fiber-sheets)
- [Glenino Carbon product families](https://carbon.glenino.com/products)

Glenino Carbon also operates a commercial B2B sourcing enquiry portal. The calculator is free to use and does not require a purchase. This repository contains the calculator implementation only, not the private catalog/site repository.

## License

MIT for the software in this repository. Product names identify their respective projects.
