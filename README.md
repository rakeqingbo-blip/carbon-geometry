# Glenino Carbon Geometry Calculator (Web + Embed Widget + Python CLI)

A small, zero-dependency calculator for nominal round-tube and rectangular-sheet composite geometry, volume, unit conversion (`mm` / `in`), and optional mass estimation from your material's documented density.

- **Live interactive calculator**: [carbon.glenino.com/tube-sheet-calculator](https://carbon.glenino.com/tube-sheet-calculator)
- **Free embeddable widget (dark/light)**: [Preview embeddable calculator](https://carbon.glenino.com/tube-sheet-calculator?embed=1&shape=tube&units=mm)

## What it does

- **Round hollow tubes**: derives inside diameter (`ID = OD - 2 × wall`), annular cross-section area (`π × wall × (OD - wall)`), and material volume.
- **Rectangular sheets / plates**: calculates blank face area and material volume.
- **Exact unit conversion**: converts between millimetres and inches (`1 in = 25.4 mm`).
- **Density-transparent mass estimate**: calculates per-piece and total mass only when you supply a density (`g/cm³`) from your Technical Data Sheet (no silent assumptions).
- **RFQ-ready export**: copies or downloads a plain-text dimensional summary with zero signup and zero server-side tracking.

## Embed on your blog, FSAE site, or engineering guide (Free)

```html
<iframe
  src="https://carbon.glenino.com/tube-sheet-calculator?embed=1&shape=tube&units=mm&theme=light"
  width="100%"
  height="580"
  style="border:1px solid #cbd5e1;border-radius:12px;"
  loading="lazy"
  title="Carbon Fiber Tube & Sheet Calculator"
></iframe>
<p style="font-size:12px;margin:6px 0 0;">
  Free <a href="https://carbon.glenino.com/tube-sheet-calculator" target="_blank" rel="noopener">Carbon Fiber Tube &amp; Sheet Calculator</a> by Glenino Carbon
</p>
```

URL parameters: `embed=1`, `shape=tube|sheet`, `units=mm|in`, `theme=dark|light`.

## Run locally (Web or Python CLI)

### Browser (no build step)

```bash
python3 -m http.server 8080
# Open http://localhost:8080
```

### Python 3 CLI (zero dependencies)

```bash
# 20 mm OD x 2 mm wall x 1,000 mm tube at 1.60 g/cm^3 example density
python3 carbon_geometry.py tube --od 20 --wall 2 --length 1000 --density 1.60

# 100 x 200 x 2 mm rectangular blank, 10 pieces
python3 carbon_geometry.py sheet --width 100 --length 200 --thickness 2 --qty 10 --density 1.60
```

### Formula Tests

```bash
node test.cjs
```

## Engineering Comparisons & Buyer Resources

- [T300 vs T700 vs T800 Carbon Fiber Comparison](https://carbon.glenino.com/t300-vs-t700-vs-t800-carbon-fiber)
- [Roll-Wrapped vs Pultruded Carbon Fiber Tubes](https://carbon.glenino.com/roll-wrapped-vs-pultruded-carbon-tubes)
- [3K Twill vs Unidirectional (UD) Carbon Fiber Sheets](https://carbon.glenino.com/3k-twill-vs-unidirectional-carbon-sheet)
- [12 Industry Applications (UAV Arms, Industrial Rollers, Robotics, FSAE/Auto, Medical, Marine)](https://carbon.glenino.com/applications/)
- [Carbon Fiber RFQ Checklist & Downloadable Worksheet](https://carbon.glenino.com/rfq-checklist)
- [Glenino Studio](https://glenino.com/)

## Limits

This is a nominal geometry utility, not an FEA, laminate-analysis, buckling, or certification tool. Excludes holes, inserts, coatings, adhesives, and machining tolerances.

## License

MIT License.
