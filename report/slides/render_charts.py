"""Draw the deck's charts as PNG images from the specs build_deck.js writes.

Google Slides drops category labels and number formats when it converts
PowerPoint charts, so the deck uses images instead. Usage:
    python3 render_charts.py charts/specs_main.json charts/specs_backup.json
"""
import json, sys
from pathlib import Path
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib import font_manager
import numpy as np

for f in font_manager.findSystemFonts():
    if "Carlito" in f:
        font_manager.fontManager.addfont(f)
plt.rcParams.update({"font.family": ["Carlito", "DejaVu Sans"], "axes.spines.top": False, "axes.spines.right": False,
                     "axes.edgecolor": "#9DB0B7", "axes.linewidth": 0.8, "xtick.color": "#1B2A33", "ytick.color": "#5D7480"})
INK, SLATE, GRID = "#1B2A33", "#5D7480", "#DCE6E8"
HERE = Path(__file__).parent

FMT = {
    "0": lambda v: f"{v:.0f}", "0.00": lambda v: f"{v:.2f}", "0.000": lambda v: f"{v:.3f}", "+0.00": lambda v: f"{v:+.2f}",
    '0.0"%"': lambda v: f"{v:.1f}%", '0"%"': lambda v: f"{v:.0f}%", '"$"#,##0': lambda v: f"${v:,.0f}",
}
AXFMT = {'"$"#,##0': lambda v, _: f"${v:,.0f}", "0%": lambda v, _: f"{v:.0%}"}


def hexc(c):
    return "#" + c


def render(spec, out):
    o, data = spec["o"], spec["data"]
    fig, ax = plt.subplots(figsize=(o["w"], o["h"]), dpi=220)
    labels = data[0]["labels"]
    n_ser, n_cat = len(data), len(labels)
    colors = [hexc(c) for c in o.get("chartColors", ["127C8A"])]
    per_point = n_ser == 1 and len(colors) == n_cat and n_cat > 1
    horiz = o.get("barDir") == "bar"
    fmt = FMT.get(o.get("dataLabelFormatCode", "0"), lambda v: f"{v:g}")
    stacked = o.get("barGrouping") == "percentStacked"
    pos = np.arange(n_cat)
    gap = o.get("barGapWidthPct", 50) / 100
    group_w = 1 / (1 + gap)
    vmin, vmax = o.get("valAxisMinVal"), o.get("valAxisMaxVal")

    if stacked:  # horizontal 100% stacked bars, values already in percent
        left = np.zeros(n_cat)
        for k, s in enumerate(data):
            vals = np.array(s["values"], float)
            bars = ax.barh(pos, vals, left=left, height=group_w, color=colors[k % len(colors)], label=s["name"])
            for b, v, l0 in zip(bars, vals, left):
                if v >= 5:
                    ax.text(l0 + v / 2, b.get_y() + b.get_height() / 2, f"{v:.0f}%", ha="center", va="center", fontsize=12,
                            color="white" if k == 0 else INK, fontweight="bold" if k == 0 else "normal")
            left += vals
        ax.set_xlim(0, 100)
        ax.xaxis.set_major_formatter(lambda v, _: f"{v:.0f}%")
        ax.set_yticks(pos, labels, fontsize=12.5)
        ax.invert_yaxis()
        ax.grid(axis="x", color=GRID, lw=0.8)
    else:
        bw = group_w / n_ser
        for k, s in enumerate(data):
            vals = np.array(s["values"], float)
            offs = pos - group_w / 2 + bw * (k + 0.5)
            col = colors if per_point else colors[k % len(colors)]
            if horiz:
                bars = ax.barh(offs, vals, height=bw * 0.95, color=col, label=s["name"])
            else:
                bars = ax.bar(offs, vals, width=bw * 0.95, color=col, label=s["name"])
            if o.get("showValue"):
                for b, v in zip(bars, vals):
                    if horiz:
                        ax.text(b.get_width() + (vmax or vals.max()) * 0.01, b.get_y() + b.get_height() / 2, fmt(v), va="center", ha="left", fontsize=12, color=INK)
                    else:
                        base = vmin or 0
                        ax.text(b.get_x() + b.get_width() / 2, b.get_height() + ((vmax or vals.max()) - base) * 0.015, fmt(v), ha="center", va="bottom", fontsize=12, color=INK)
        if horiz:
            ax.set_yticks(pos, labels, fontsize=12.5)
            ax.set_xlim(vmin if vmin is not None else 0, vmax)
            ax.grid(axis="x", color=GRID, lw=0.8)
        else:
            ax.set_xticks(pos, labels, fontsize=12.5)
            ax.set_ylim(vmin if vmin is not None else 0, vmax)
            if o.get("valAxisMajorUnit") and vmax is not None:
                ax.set_yticks(np.arange(vmin or 0, vmax + 1e-9, o["valAxisMajorUnit"]))
            ax.grid(axis="y", color=GRID, lw=0.8)
        vf = AXFMT.get(o.get("valAxisLabelFormatCode"))
        if vf:
            (ax.xaxis if horiz else ax.yaxis).set_major_formatter(vf)
    ax.set_axisbelow(True)
    ax.tick_params(axis="both", length=0, labelsize=11)
    ax.tick_params(axis="y" if not horiz else "x", labelcolor=SLATE)
    if horiz or stacked:
        ax.spines["left"].set_visible(False)
    else:
        ax.spines["left"].set_visible(False)
    if o.get("showTitle"):
        ax.set_title(o["title"], fontsize=13.5, color=INK, loc="left", pad=12, wrap=True)
    if o.get("showLegend"):
        ax.legend(loc="upper center", bbox_to_anchor=(0.5, -0.1), ncol=n_ser, frameon=False, fontsize=12, handlelength=1.2)
    fig.tight_layout()
    fig.savefig(out, dpi=220, facecolor="white")
    plt.close(fig)


for spec_file in sys.argv[1:]:
    for spec in json.load(open(spec_file)):
        out = HERE / "charts" / f"{spec['key']}.png"
        render(spec, out)
        print("drew", out.name)
