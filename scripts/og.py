#!/usr/bin/env python3
"""Generates public/og/<lang>-<page>.png (1200x630). Needs rsvg-convert + IBM Plex Sans Arabic + Inter installed.
Run:  node --experimental-strip-types scripts/og-data.mjs > /tmp/og.json && python3 scripts/og.py /tmp/og.json"""
import json, re, subprocess, sys, os, html
data = json.load(open(sys.argv[1]))
os.makedirs('public/og', exist_ok=True)
icon = open('public/brand/icon.svg').read()
icon_paths = ''.join(re.findall(r'<path[^>]*/>', icon)).replace('#0A1F3A', '#FAFBFD')

def wrap(text, n):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if len(t) > n and cur: lines.append(cur); cur = w
        else: cur = t
    if cur: lines.append(cur)
    return lines

def title_svg(t, rtl):
    # "(word)" -> cyan word with faint parentheses
    out = []
    for part in re.split(r'(\([^()]+\))', t):
        if not part: continue
        if part.startswith('('):
            out.append(f'<tspan fill="#FAFBFD" fill-opacity=".35">(</tspan><tspan fill="#00C1D2">{html.escape(part[1:-1])}</tspan><tspan fill="#FAFBFD" fill-opacity=".35">)</tspan>')
        else:
            out.append(html.escape(part))
    return ''.join(out)

for L, pages in data.items():
    rtl = L == 'ar'
    font = "IBM Plex Sans Arabic" if rtl else "Inter"
    logo = open(f'public/brand/logo-{L}-dark.svg').read()
    vb = re.search(r'viewBox="([\d. ]+)"', logo).group(1).split()
    lw, lh = float(vb[2]), float(vb[3])
    logo_inner = re.sub(r'^.*?<svg[^>]*>|</svg>\s*$', '', re.sub(r'<title>.*?</title>', '', logo), flags=re.S)
    for key, p in pages.items():
        lines = wrap(p['title'], 26 if rtl else 24)[:3]
        fs = 72 if len(lines) <= 2 else 62
        lh_ = fs * (1.35 if rtl else 1.08)
        y0 = 300 - (len(lines) - 1) * lh_ / 2
        x = 1120 if rtl else 80
        anchor = 'start'  # in RTL, logical start is the right edge
        tl = ''.join(f'<text x="{x}" y="{y0 + i*lh_:.0f}" text-anchor="{anchor}" direction="{"rtl" if rtl else "ltr"}" font-family="{font}" font-weight="700" font-size="{fs}" fill="#FAFBFD">{title_svg(l, rtl)}</text>' for i, l in enumerate(lines))
        scale = 46 / lh
        lx = (1120 - lw*scale) if rtl else 80
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#0A1F3A"/>
<g transform="translate({ -40 if rtl else 820},250) scale(1.05)" opacity=".07"><g transform="translate(-56,-111)">{icon_paths}</g></g>
<rect x="0" y="622" width="1200" height="8" fill="#00C1D2"/>
<text x="{x}" y="120" text-anchor="{anchor}" direction="{"rtl" if rtl else "ltr"}" font-family="{font}" font-weight="600" font-size="26" fill="#00C1D2">{html.escape(p["eyebrow"])}</text>
{tl}
<g transform="translate({lx:.1f},520) scale({scale:.4f}) translate({-float(vb[0])},{-float(vb[1])})">{logo_inner}</g>
<text x="{80 if rtl else 1120}" y="555" text-anchor="{"start" if rtl else "end"}" font-family="Inter" font-weight="600" font-size="24" fill="#A7B2C0">wasmuna.com</text>
</svg>'''
        open('/tmp/og.svg', 'w').write(svg)
        subprocess.run(['rsvg-convert', '-w', '1200', '-h', '630', '/tmp/og.svg', '-o', f'public/og/{L}-{key}.png'], check=True)
print('ok', sum(len(v) for v in data.values()))
