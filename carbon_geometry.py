#!/usr/bin/env python3
"""Glenino Carbon nominal tube & sheet geometry calculator (Python CLI & module).

MIT License — https://carbon.glenino.com/tube-sheet-calculator
Calculates annular tube or rectangular sheet volume and optional mass from a
user-supplied material density (no default composite density is assumed).
"""
import argparse
import math
import sys

MM_PER_INCH = 25.4


def calculate_tube(od: float, wall: float, length: float, units: str = "mm", quantity: int = 1, density: float | None = None) -> dict:
    if units not in ("mm", "in"):
        raise ValueError("units must be 'mm' or 'in'")
    factor = MM_PER_INCH if units == "in" else 1.0
    od_mm = od * factor
    wall_mm = wall * factor
    length_mm = length * factor
    if od_mm <= 0 or wall_mm <= 0 or length_mm <= 0:
        raise ValueError("All dimensions must be positive.")
    if 2.0 * wall_mm >= od_mm:
        raise ValueError("Wall thickness must be less than half of outer diameter (hollow tube).")
    if quantity < 1 or int(quantity) != quantity:
        raise ValueError("Quantity must be a positive integer.")
    if density is not None and density <= 0:
        raise ValueError("Density must be positive when provided.")

    id_mm = od_mm - 2.0 * wall_mm
    area_mm2 = math.pi * wall_mm * (od_mm - wall_mm)
    volume_cm3 = (area_mm2 * length_mm) / 1000.0
    total_volume_cm3 = volume_cm3 * quantity
    mass_g = volume_cm3 * density if density is not None else None
    total_mass_g = total_volume_cm3 * density if density is not None else None

    return {
        "shape": "tube",
        "units": units,
        "od_mm": od_mm,
        "wall_mm": wall_mm,
        "id_mm": id_mm,
        "length_mm": length_mm,
        "quantity": int(quantity),
        "area_mm2": area_mm2,
        "volume_cm3": volume_cm3,
        "total_volume_cm3": total_volume_cm3,
        "density_g_cm3": density,
        "mass_g": mass_g,
        "total_mass_g": total_mass_g,
    }


def calculate_sheet(width: float, thickness: float, length: float, units: str = "mm", quantity: int = 1, density: float | None = None) -> dict:
    if units not in ("mm", "in"):
        raise ValueError("units must be 'mm' or 'in'")
    factor = MM_PER_INCH if units == "in" else 1.0
    w_mm = width * factor
    t_mm = thickness * factor
    l_mm = length * factor
    if w_mm <= 0 or t_mm <= 0 or l_mm <= 0:
        raise ValueError("All dimensions must be positive.")
    if quantity < 1 or int(quantity) != quantity:
        raise ValueError("Quantity must be a positive integer.")
    if density is not None and density <= 0:
        raise ValueError("Density must be positive when provided.")

    area_mm2 = w_mm * l_mm
    volume_cm3 = (area_mm2 * t_mm) / 1000.0
    total_volume_cm3 = volume_cm3 * quantity
    mass_g = volume_cm3 * density if density is not None else None
    total_mass_g = total_volume_cm3 * density if density is not None else None

    return {
        "shape": "sheet",
        "units": units,
        "width_mm": w_mm,
        "thickness_mm": t_mm,
        "length_mm": l_mm,
        "quantity": int(quantity),
        "area_mm2": area_mm2,
        "volume_cm3": volume_cm3,
        "total_volume_cm3": total_volume_cm3,
        "density_g_cm3": density,
        "mass_g": mass_g,
        "total_mass_g": total_mass_g,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Nominal carbon fiber round-tube & rectangular-sheet volume/mass calculator (https://carbon.glenino.com/tube-sheet-calculator)"
    )
    sub = parser.add_subparsers(dest="shape", required=True)

    p_tube = sub.add_parser("tube", help="Round hollow tube")
    p_tube.add_argument("--od", type=float, required=True, help="Outer diameter")
    p_tube.add_argument("--wall", type=float, required=True, help="Wall thickness")
    p_tube.add_argument("--length", type=float, required=True, help="Tube length")
    p_tube.add_argument("--units", choices=["mm", "in"], default="mm")
    p_tube.add_argument("--qty", type=int, default=1)
    p_tube.add_argument("--density", type=float, default=None, help="Material density in g/cm^3 (optional)")

    p_sheet = sub.add_parser("sheet", help="Rectangular sheet / plate")
    p_sheet.add_argument("--width", type=float, required=True, help="Sheet width")
    p_sheet.add_argument("--thickness", type=float, required=True, help="Sheet thickness")
    p_sheet.add_argument("--length", type=float, required=True, help="Sheet length")
    p_sheet.add_argument("--units", choices=["mm", "in"], default="mm")
    p_sheet.add_argument("--qty", type=int, default=1)
    p_sheet.add_argument("--density", type=float, default=None, help="Material density in g/cm^3 (optional)")

    args = parser.parse_args(argv)
    if args.shape == "tube":
        res = calculate_tube(args.od, args.wall, args.length, args.units, args.qty, args.density)
        print(f"Shape: Round hollow tube (ID = {res['id_mm']:.4f} mm)")
        print(f"Cross-section area: {res['area_mm2']:.4f} mm^2")
    else:
        res = calculate_sheet(args.width, args.thickness, args.length, args.units, args.qty, args.density)
        print("Shape: Rectangular sheet / plate")
        print(f"Blank face area: {res['area_mm2']:.4f} mm^2")

    print(f"Volume per piece: {res['volume_cm3']:.4f} cm^3")
    print(f"Total volume ({res['quantity']} pcs): {res['total_volume_cm3']:.4f} cm^3")
    if res["mass_g"] is not None:
        print(f"Estimated mass per piece (@ {res['density_g_cm3']} g/cm^3): {res['mass_g']:.4f} g")
        print(f"Estimated total mass: {res['total_mass_g']:.4f} g")
    else:
        print("Mass: not estimated (pass --density from your material TDS)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
