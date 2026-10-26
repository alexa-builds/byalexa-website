"""Regenerate the local brand assets from src/config.ts and the CSS palette.
Optional authoring tool: requires Pillow and fontTools; never used at runtime/build.
Run from the project root: python3 scripts/generate-brand-assets.py
"""
from pathlib import Path
import re
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

root = Path(__file__).resolve().parents[1]
public = root / 'public'
name = re.search(r'name:\s*"([^"]+)"', (root / 'src/config.ts').read_text()).group(1)
css = (root / 'src/styles/global.css').read_text()
def color(token):
    return re.search(r'--' + token + r':\s*(#[\da-fA-F]+)', css).group(1)
paper, ink, muted = color('paper'), color('ink'), color('muted')
accent, lavender = color('accent'), color('lavender')

mark = 'M17 13h-6v38h6m30-38h6v38h-6M23 43l9-23 9 23m-15-8h12'
(public / 'favicon.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="{ink}"/><path d="{mark}" fill="none" stroke="{lavender}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>')

# Outline the actual wordmark font so the standalone SVG renders consistently.
font = TTFont(public / 'fonts/instrument-serif.ttf')
glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
pen = SVGPathPen(glyphs, ntos=lambda value: f"{value:.3f}".rstrip("0").rstrip("."))
scale = 37 / font['head'].unitsPerEm
x = 49
for char in name:
    glyph = glyphs[cmap[ord(char)]]
    glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, x, 39)))
    x += glyph.width * scale - .5
wordmark = pen.getCommands()
(public / 'logo.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {x+8:.1f} 55" role="img" aria-label="{name}"><title>{name}</title><g transform="translate(2 8)" fill="none" stroke="{accent}" stroke-width="1.7"><path d="M9 5H4v26h5M27 5h5v26h-5M12 24l6-14 6 14m-10-5h8"/></g><path fill="{ink}" d="{wordmark}"/></svg>')

icon = Image.new('RGB', (720, 720), ink)
draw = ImageDraw.Draw(icon)
for points in [[(190,150),(130,150),(130,570),(190,570)],[(530,150),(590,150),(590,570),(530,570)],[(255,485),(360,230),(465,485)],[(290,400),(430,400)]]:
    draw.line(points, fill=lavender, width=25, joint='curve')
icon.resize((180,180), Image.Resampling.LANCZOS).save(public / 'apple-touch-icon.png')
icon.resize((64,64), Image.Resampling.LANCZOS).save(public / 'favicon.ico', sizes=[(16,16),(32,32),(48,48),(64,64)])

def serif(size, italic=False):
    return ImageFont.truetype(str(public / f'fonts/instrument-serif{"-italic" if italic else ""}.ttf'), size)
def sans(size):
    return ImageFont.truetype(str(public / 'fonts/dm-sans.ttf'), size)
og = Image.new('RGB', (1200,630), paper)
draw = ImageDraw.Draw(og)
draw.text((65,43), name, font=serif(43), fill=ink)
draw.text((785,60), 'INDEPENDENT PRODUCT & QA', font=sans(14), fill=muted)
draw.line([(65,111),(1135,111)], fill=color('line'), width=1)
draw.text((65,165), 'Find what’s broken.', font=serif(94), fill=ink)
draw.text((65,270), 'Discover what’s next.', font=serif(94,True), fill=accent)
draw.text((65,451), 'Human-led testing. Independent product thinking.', font=sans(21), fill=muted)
draw.text((65,490), 'Developer-ready recommendations.', font=sans(21), fill=muted)
draw.line([(65,561),(1135,561)], fill=color('line'), width=1)
draw.rectangle((65,589,72,596), fill=accent)
draw.text((85,583), 'FUNCTIONAL QA  /  PRODUCT & UX AUDITS  /  REQUIREMENTS', font=sans(14), fill=ink)
og.save(public / 'images/og.png', optimize=True)
print('Updated SVG wordmark, favicon, Apple touch icon, and social-sharing image.')
