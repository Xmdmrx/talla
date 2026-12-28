# Generate elegant fashion line-art SVG placeholders for TALLA products
# Original artwork in brand palette (burgundy / gold / ivory / beige)
import os

OUT = "public/images/products"
os.makedirs(OUT, exist_ok=True)

W, H = 800, 1000

def svg(bg, inner, code):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">
  <rect width="{W}" height="{H}" fill="{bg}"/>
  <rect x="28" y="28" width="{W-56}" height="{H-56}" fill="none" stroke="#C6AE87" stroke-width="1.5" opacity="0.6"/>
  {inner}
  <text x="{W/2}" y="{H-52}" text-anchor="middle" font-family="Georgia, serif" font-size="22" letter-spacing="10" fill="#64152F" opacity="0.55">TALLA</text>
  <text x="{W/2}" y="{H-80}" text-anchor="middle" font-family="Georgia, serif" font-size="13" letter-spacing="4" fill="#C6AE87">{code}</text>
</svg>'''

def tracksuit(main, accent):
    # hoodie
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- hoodie torso -->
    <path d="M330 300 Q400 270 470 300 L510 340 L540 470 L490 490 L485 620 L315 620 L310 490 L260 470 L290 340 Z" fill="{accent}" opacity="0.14"/>
    <path d="M330 300 Q400 270 470 300 L510 340 L540 470 L490 490 L485 620 L315 620 L310 490 L260 470 L290 340 Z"/>
    <!-- hood -->
    <path d="M345 305 Q360 240 400 235 Q440 240 455 305" fill="{accent}" opacity="0.2"/>
    <path d="M345 305 Q360 240 400 235 Q440 240 455 305"/>
    <!-- drawstrings -->
    <line x1="388" y1="310" x2="386" y2="355"/>
    <line x1="412" y1="310" x2="414" y2="355"/>
    <!-- pocket -->
    <path d="M345 500 L455 500 L440 570 L360 570 Z"/>
    <!-- zipper -->
    <line x1="400" y1="315" x2="400" y2="615" stroke-width="4"/>
    <!-- joggers -->
    <path d="M325 640 L475 640 L500 830 L440 835 L400 700 L360 835 L300 830 Z" fill="{accent}" opacity="0.14"/>
    <path d="M325 640 L475 640 L500 830 L440 835 L400 700 L360 835 L300 830 Z"/>
    <line x1="325" y1="660" x2="475" y2="660" stroke-width="4"/>
    <!-- side stripes -->
    <line x1="330" y1="665" x2="306" y2="822" stroke="{accent}" stroke-width="4"/>
    <line x1="470" y1="665" x2="494" y2="822" stroke="{accent}" stroke-width="4"/>
  </g>'''

def suit(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- blazer -->
    <path d="M330 290 L395 275 L405 300 L395 620 L305 620 L300 430 L322 320 Z" fill="{accent}" opacity="0.14"/>
    <path d="M470 290 L405 275 L395 300 L405 620 L495 620 L500 430 L478 320 Z" fill="{accent}" opacity="0.14"/>
    <path d="M330 290 L395 275 L405 300 L395 620 L305 620 L300 430 L322 320 Z"/>
    <path d="M470 290 L405 275 L395 300 L405 620 L495 620 L500 430 L478 320 Z"/>
    <!-- lapels -->
    <path d="M395 275 L370 340 L400 400 L430 340 Z" fill="{accent}" opacity="0.22"/>
    <path d="M395 275 L370 340 L400 400 L430 340 Z"/>
    <!-- trousers -->
    <path d="M330 645 L470 645 L480 850 L420 850 L402 690 L380 850 L320 850 Z" fill="{accent}" opacity="0.14"/>
    <path d="M330 645 L470 645 L480 850 L420 850 L402 690 L380 850 L320 850 Z"/>
    <line x1="330" y1="663" x2="470" y2="663" stroke-width="4"/>
  </g>'''

def twopiece(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- relaxed shirt -->
    <path d="M320 290 Q400 255 480 290 L545 430 L490 460 L478 610 L322 610 L310 460 L255 430 Z" fill="{accent}" opacity="0.14"/>
    <path d="M320 290 Q400 255 480 290 L545 430 L490 460 L478 610 L322 610 L310 460 L255 430 Z"/>
    <path d="M365 280 L400 340 L435 280" stroke-width="5"/>
    <line x1="400" y1="345" x2="400" y2="605" stroke-width="4"/>
    <circle cx="415" cy="420" r="3.5" fill="{main}" stroke="none"/>
    <circle cx="415" cy="470" r="3.5" fill="{main}" stroke="none"/>
    <!-- wide pants -->
    <path d="M322 630 L478 630 L505 840 L430 842 L400 690 L370 842 L295 840 Z" fill="{accent}" opacity="0.14"/>
    <path d="M322 630 L478 630 L505 840 L430 842 L400 690 L370 842 L295 840 Z"/>
    <path d="M322 660 Q400 675 478 660" stroke-width="4"/>
  </g>'''

def blouse(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M315 300 Q400 260 485 300 L550 480 L488 505 L470 640 Q400 665 330 640 L312 505 L250 480 Z" fill="{accent}" opacity="0.16"/>
    <path d="M315 300 Q400 260 485 300 L550 480 L488 505 L470 640 Q400 665 330 640 L312 505 L250 480 Z"/>
    <path d="M360 285 L400 380 L440 285" stroke-width="5"/>
    <path d="M330 640 Q400 590 470 640" stroke-width="4"/>
  </g>'''

def pants(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M300 220 L500 220 L540 850 L445 850 L403 420 L355 850 L260 850 Z" fill="{accent}" opacity="0.16"/>
    <path d="M300 220 L500 220 L540 850 L445 850 L403 420 L355 850 L260 850 Z"/>
    <path d="M300 258 Q400 275 500 258" stroke-width="5"/>
    <circle cx="400" cy="240" r="6" fill="{accent}" stroke="{main}" stroke-width="4"/>
  </g>'''

def dress(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- bodice -->
    <path d="M340 265 L460 265 L470 460 L330 460 Z" fill="{accent}" opacity="0.16"/>
    <path d="M340 265 L460 265 L470 460 L330 460 Z"/>
    <!-- straps -->
    <line x1="348" y1="270" x2="360" y2="235"/>
    <line x1="452" y1="270" x2="440" y2="235"/>
    <!-- pleated waist -->
    <path d="M330 460 L470 460 L478 505 L322 505 Z" fill="{accent}" opacity="0.24"/>
    <path d="M330 460 L470 460 L478 505 L322 505 Z"/>
    <line x1="352" y1="462" x2="348" y2="503" stroke-width="4"/>
    <line x1="378" y1="462" x2="376" y2="503" stroke-width="4"/>
    <line x1="404" y1="462" x2="404" y2="503" stroke-width="4"/>
    <line x1="430" y1="462" x2="432" y2="503" stroke-width="4"/>
    <line x1="456" y1="462" x2="460" y2="503" stroke-width="4"/>
    <!-- skirt -->
    <path d="M322 505 L478 505 L545 820 Q400 855 255 820 Z" fill="{accent}" opacity="0.14"/>
    <path d="M322 505 L478 505 L545 820 Q400 855 255 820 Z"/>
  </g>'''

def casual(main, accent):
    return f'''
  <g stroke="{main}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- crewneck -->
    <path d="M325 295 Q400 265 475 295 L525 345 L545 480 L495 495 L490 615 L310 615 L305 495 L255 480 L275 345 Z" fill="{accent}" opacity="0.14"/>
    <path d="M325 295 Q400 265 475 295 L525 345 L545 480 L495 495 L490 615 L310 615 L305 495 L255 480 L275 345 Z"/>
    <path d="M355 300 Q400 320 445 300" stroke-width="5"/>
    <path d="M345 505 L455 505 L440 575 L360 575 Z"/>
    <!-- sweatpants -->
    <path d="M320 635 L480 635 L498 820 Q450 832 435 820 L400 700 L365 820 Q350 832 302 820 Z" fill="{accent}" opacity="0.14"/>
    <path d="M320 635 L480 635 L498 820 Q450 832 435 820 L400 700 L365 820 Q350 832 302 820 Z"/>
  </g>'''

# slug, code label, background, stroke color, accent fill
products = [
    ("velvet-tracksuit-burgundy", "TR-01", "#F8F7F2", "#64152F", "#64152F", tracksuit),
    ("knitted-tracksuit-beige",   "TR-02", "#F8F7F2", "#8A6D4F", "#E9DFD0", tracksuit),
    ("wool-blend-suit-charcoal",  "ST-01", "#F8F7F2", "#292329", "#292329", suit),
    ("linen-two-piece-ivory",     "TP-01", "#E9DFD0", "#8A6D4F", "#F8F7F2", twopiece),
    ("satin-blouse-gold",         "BL-01", "#F8F7F2", "#A98B5C", "#C6AE87", blouse),
    ("wide-leg-pants-black",      "PT-01", "#E9DFD0", "#292329", "#292329", pants),
    ("midi-dress-burgundy",       "DR-01", "#F8F7F2", "#64152F", "#64152F", dress),
    ("casual-crew-set-olive",     "CS-01", "#F8F7F2", "#6B6B3A", "#6B6B3A", casual),
]

for slug, code, bg, stroke, accent, drawer in products:
    inner = drawer(stroke, accent)
    content = svg(bg, inner, code)
    path = f"{OUT}/{slug}.svg"
    with open(path, "w", encoding="utf8") as f:
        f.write(content)
    print("✓", path)

# detail/close-up variants for gallery (cropped, different bg)
for slug, code, bg, stroke, accent, drawer in products:
    inner = drawer(stroke, accent)
    content = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="150 120 {W-300} {H-240}">
  <rect x="150" y="120" width="{W-300}" height="{H-240}" fill="{bg}"/>
  {inner}
</svg>'''
    path = f"{OUT}/{slug}-detail.svg"
    with open(path, "w", encoding="utf8") as f:
        f.write(content)
    print("✓", path)

print("done")
