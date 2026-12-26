"""Adds movement to the brand's drawings and draws the extra ones the site needs.

Run from the project root: python3 scripts/drawings.py
Safe to run again: a drawing that already moves is left alone.
Everything stops for people who ask their device for less motion.
"""
import math, re
from pathlib import Path

OUT = Path('public/drawings')
INK, ORANGE = '#1E2429', '#F1552C'
CALM = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}'


def style(css): return f'<style>{css}{LIFE}{CALM}</style>'


# People shift on their feet and trees lean in the wind, in every drawing.
LIFE = ('.who,.tree{transform-box:fill-box;transform-origin:50% 100%}.who{animation:who 1.7s ease-in-out infinite alternate}.tree{animation:tree 2.8s ease-in-out infinite alternate}'
        '@keyframes who{from{transform:rotate(-2.6deg)}to{transform:rotate(2.6deg) scaleY(1.04)}}@keyframes tree{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}')


def alive(shapes):
    """In these drawings a group with a head in it is a person, and any other group is a tree."""
    return [f'<g class="{"who" if "<circle" in s else "tree"}" style="animation-delay:-{i * .7 % 3:.1f}s">{s}</g>' if s.startswith('<g transform=') else s for i, s in enumerate(shapes)]


# ---------- movement for the drawings from the logo pack ----------

def loop(name, frames, seconds, ease='ease-in-out', extra='', delay=0):
    return f'@keyframes {name}{{{frames}}}.{name}{{animation:{name} {seconds}s {ease} {delay}s infinite {extra}}}'


def appear(name, start):
    """Pops in at `start` percent of an 8 second loop and leaves at the end of it."""
    return loop(name, f'0%,{start}%{{opacity:0}}{start + 4}%,92%{{opacity:1}}98%,100%{{opacity:0}}', 8, 'linear')


# Bars grow along the wall's slant: skew it straight, scale, skew back.
def grow(scale): return f'transform:translate(149px,52px) skewY(30deg) scaleY({scale}) skewY(-30deg) translate(-149px,-52px)'


BARS = ''.join(f'.b{i}{{animation:bar 7s ease-in-out {i * .12:.2f}s infinite}}' for i in range(6))
SWAY = loop('sway', 'to{transform:translateY(-14px)}', 2.2, extra='alternate')
BRISK = '.left .who,.right .who,.visit .who{animation-duration:.38s}'
MARCH = '@keyframes march{to{stroke-dashoffset:-%s}}'

# file: ([(first shape, last shape, class)], css)
MOVES = {
    # Someone clicks Order now on the shop's site and gets a tick; people walk past, one goes in.
    'floor-found': ([(95, 95, 'pin'), (94, 94, 'spot'), (54, 55, 'press'), (96, 96, 'visit'), (97, 97, 'left'), (98, 98, 'right')],
        loop('pin', '0%,100%{transform:none;animation-timing-function:cubic-bezier(.2,.6,.4,1)}50%{transform:translateY(-34px);animation-timing-function:cubic-bezier(.6,0,.8,.4)}', 1.5, 'linear')
        + '.spot{transform-box:fill-box;transform-origin:center}' + loop('spot', '50%{transform:scale(.6);opacity:.5}', 1.5)
        + '.press{transform-box:fill-box;transform-origin:center}' + loop('press', '0%,24%{transform:none}28%{transform:scale(.86)}32%,100%{transform:none}', 6)
        + '.bought{opacity:0}' + loop('bought', '0%,33%{opacity:0}37%,88%{opacity:1}94%,100%{opacity:0}', 6, 'linear')
        + '.pointer{opacity:0}' + loop('pointer', '0%{opacity:0;transform:translate(150px,120px)}6%{opacity:1}24%,40%{opacity:1;transform:none}56%,100%{opacity:0;transform:translate(60px,90px)}', 6)
        + loop('visit', '0%{opacity:0;transform:translate(-208px,-120px)}6%{opacity:1}52%,56%{opacity:1;transform:none}72%{opacity:1;transform:translate(64px,-37px)}78%,100%{opacity:0;transform:translate(66px,-38px)}', 9, 'linear')
        + loop('left', '0%{opacity:0;transform:translate(180px,104px)}7%,93%{opacity:1}100%{opacity:0;transform:translate(-120px,-69px)}', 10, 'linear', delay=-4)
        + loop('right', '0%{opacity:0;transform:translate(-40px,-23px)}7%,93%{opacity:1}100%{opacity:0;transform:translate(262px,151px)}', 11, 'linear', delay=-3) + BRISK),
    # Messages arrive, the parcel goes along the counter, a sold box leaves and the next one drops in.
    'floor-serve': ([(41, 41, 'c1'), (43, 43, 'c2'), (45, 45, 'c3'), (104, 105, 'c0'), (106, 107, 'c1'), (108, 109, 'c2'), (110, 111, 'c3'), (79, 79, 'till'), (93, 93, 'blink'), (94, 96, 'pass'), (113, 113, 'shop'), (118, 120, 'sold')],
        appear('c0', 1) + appear('c1', 12) + appear('c2', 26) + appear('c3', 40) + loop('blink', '50%{opacity:.15}', 1)
        + loop('till', '0%,10%{transform:none}40%,55%{transform:translate(-74px,-43px)}85%,100%{transform:none}', 7)
        + loop('pass', '0%{opacity:0;transform:translate(-6px,-46px)}12%,40%{opacity:1;transform:none}75%{opacity:1;transform:translate(46px,26.5px)}85%,100%{opacity:0;transform:translate(46px,-20px)}', 7)
        + loop('shop', '0%,12%{transform:none}38%,58%{transform:translate(30px,38px)}86%,100%{transform:none}', 7)
        + loop('sold', '0%,48%{opacity:1;transform:none}64%{opacity:0;transform:translateY(-70px)}65%{opacity:0;transform:translateY(-90px)}70%{opacity:1}80%{transform:none}84%{transform:translateY(-9px)}88%,100%{opacity:1;transform:none}', 7) + BRISK),
    # The trolley loads at the shelf and crosses the floor, screens fill in, a request gets approved.
    'floor-run': ([(31 + i, 31 + i, f'b{i}') for i in range(6)] + [(39, 39, 'tick'), (42, 42, 'tick t2'), (45, 45, 'tick t3')]
        + [(139 + i, 139 + i, f'row r{i}') for i in range(8)] + [(173 + i, 173 + i, f'row r{i}') for i in range(7)] + [(201, 203, 'top'), (185, 204, 'cart'), (212, 213, 'press')],
        f'@keyframes bar{{0%{{{grow(.15)}}}22%,86%{{{grow(1)}}}100%{{{grow(.15)}}}}}' + BARS
        + loop('cart', '0%,16%{transform:translate(-55px,-32px)}46%,62%{transform:translate(52px,30px)}94%,100%{transform:translate(-55px,-32px)}', 8)
        + loop('top', '0%,2%{opacity:0;transform:translateY(-70px)}6%{opacity:1}13%,50%{opacity:1;transform:none}60%,100%{opacity:0;transform:translateY(-70px)}', 8)
        + loop('row', '0%{opacity:0}5%,82%{opacity:1}90%,100%{opacity:0}', 4, 'linear') + ''.join(f'.r{i}{{animation-delay:{i * .22:.2f}s}}' for i in range(8))
        + loop('tick', '0%,70%{opacity:1}76%{opacity:.1}84%{opacity:1}', 3, 'linear') + '.t2{animation-delay:-1s}.t3{animation-delay:-2s}'
        + '.press{transform-box:fill-box;transform-origin:center}' + loop('press', '0%,34%{transform:none}39%{transform:scale(.84)}44%,100%{transform:none}', 5)
        + '.yes{opacity:0}' + loop('yes', '0%,43%{opacity:0}48%,90%{opacity:1}96%,100%{opacity:0}', 5, 'linear')),
    # Invoices step through the machine: in on the left, read on the screen, out on the right.
    'floor-auto': ([(101, 108, 'feed'), (110, 117, 'hum'), (114, 114, 'l1'), (115, 115, 'l2'), (116, 116, 'l3'), (143, 143, 'mind'), (144, 144, 'fetch')]
        + [(29, 29, 'n1'), (30, 30, 'w1'), (32, 32, 'n2'), (33, 33, 'w2'), (35, 35, 'n3'), (36, 36, 'w3')],
        loop('feed', '0%{transform:none}60%,100%{transform:translate(45px,26px)}', 2.4) + loop('ship', '0%{transform:none}60%,100%{transform:translate(46.7px,27px)}', 2.4)
        + '.new{opacity:0}' + loop('new', '0%{opacity:0}35%,100%{opacity:1}', 2.4, 'linear') + loop('gone', '0%,20%{opacity:1}60%,100%{opacity:0}', 2.4, 'linear')
        + loop('hum', '50%{transform:translateY(-1.6px)}', .3, 'linear')
        + ''.join(loop(f'l{i + 1}', f'0%,{4 + i * 16}%{{opacity:0}}{9 + i * 16}%,92%{{opacity:1}}98%,100%{{opacity:0}}', 4.8, 'linear') for i in range(3))
        + '.scan{opacity:0}' + loop('scan', '0%{opacity:0;transform:none}5%{opacity:.75}40%{opacity:.75;transform:translateY(58px)}45%,100%{opacity:0;transform:translateY(58px)}', 4.8, 'linear')
        + ''.join(f'.n{i + 1} path{{animation:node 7.2s linear {(i - 3) * 2.4:.1f}s infinite}}.w{i + 1} path{{animation:word 7.2s linear {(i - 3) * 2.4:.1f}s infinite}}' for i in range(3))
        + '@keyframes node{0%,30%{fill:#F1552C}35%,95%{fill:#fff}100%{fill:#F1552C}}@keyframes word{0%,30%{fill:#fff}35%,95%{fill:#1E2429}100%{fill:#fff}}'
        + loop('mind', '0%,8%{transform:none}46%,58%{transform:translate(66px,38px)}96%,100%{transform:none}', 7.2)
        + loop('fetch', '0%,10%{transform:none}35%,50%{transform:translate(38px,22px)}80%,100%{transform:none}', 4.8)),
    'scene-singapore': ([(51, 51, 'job'), (110, 123, 'drive')],
        loop('drive', '0%{opacity:0;transform:translate(-31px,-18px)}8%{opacity:1}20%{transform:translate(-31px,-18px)}80%{transform:translate(62px,36px)}92%{opacity:1}100%{opacity:0;transform:translate(62px,36px)}', 7)
        + loop('job', '50%{opacity:.35}', 2.4)),
    # A van stops at Subang and its stock goes from Low to OK.
    'scene-malaysia': ([(44, 45, 'live'), (56, 57, 'low'), (171, 171, 'ok'), (77, 77, 'lamp'), (116, 116, 'lamp l2'), (149, 149, 'lamp l3'), (167, 167, 'stroll'), (168, 168, 'stroll s2'), (169, 169, 'stroll s3'), (172, 172, 'van')],
        loop('live', '50%{opacity:.3}', 1.8) + loop('low', '0%,40%{opacity:1}44%,94%{opacity:0}98%{opacity:1}', 10, 'linear') + '.ok{opacity:0}' + loop('ok', '0%,40%{opacity:0}44%,94%{opacity:1}98%{opacity:0}', 10, 'linear')
        + '.lamp path{animation:lamp 6s linear infinite}.l2 path{animation-delay:-2s}.l3 path{animation-delay:-4s}@keyframes lamp{0%,45%{fill:#E4E7E5}50%,95%{fill:#FBDDD2}}'
        + loop('stroll', '0%,10%{transform:none}50%,60%{transform:translate(43px,25px)}100%{transform:none}', 9) + '.s2{animation-duration:11s;animation-delay:-3s}.s3{animation-duration:8s;animation-delay:-5s}'
        + loop('van', '0%{opacity:0;transform:translate(-216px,-125px)}5%{opacity:1}28%,52%{opacity:1;transform:none}78%{opacity:1;transform:translate(234px,135px)}83%,100%{opacity:0;transform:translate(234px,135px)}', 10)),
    'step-talk': ([], '[stroke-dasharray]{animation:march 1.6s linear infinite}' + MARCH % 24),
    'step-draw': ([], '[stroke-dasharray]{animation:march 1.4s linear infinite}' + MARCH % 22),
    'step-improve': ([(61, 63, 'sway')], SWAY),
}
SHAPE = re.compile(r'<g\b.*?</g>|<[a-z]+\b[^>]*/>', re.S)


def delivery(shapes):
    # People stand closer to the shops, which leaves the front of the street for the van.
    for i, (x, y) in {167: (-263.3, 312), 168: (-79.7, 422), 169: (107.4, 522)}.items():
        assert f'translate({x} {y})' in shapes[i]
        shapes[i] = shapes[i].replace(f'translate({x} {y})', f'translate({x + 17:.1f} {y - 10})')
    van = re.search(r'<g class="drive">(.*?)</g>', (OUT / 'scene-singapore.svg').read_text(), re.S)[1]
    shapes += [f'<path transform="translate(0 31.2)"{shapes[52][5:]}', f'<g id="van" transform="translate(-125.8 126.2) scale(.82)">{van}</g>']


def paper(shapes, first, last, dx, dy): return f'<g transform="translate({dx} {dy})">' + ''.join(shapes[first:last + 1]) + '</g>'


def machine(shapes):
    # One more sheet waiting on each belt, so the line never has a gap. The clip hides a sheet until it leaves the slot.
    shapes[101] = '<g class="new">' + paper(shapes, 101, 104, -45, -26) + '</g>' + shapes[101]
    coming = paper(shapes, 135, 138, -46.7, -27)
    shapes[135] = '<clipPath id="slot"><path d="M57.2 255L112.6 223L420 400.500L364 432.500Z"/></clipPath><g clip-path="url(#slot)"><g class="ship">' + coming + shapes[135]
    shapes[139] = '<g class="gone">' + shapes[139]
    shapes[142] += '</g></g></g>'
    shapes[113] += '<path class="scan" d="M-53.8 163L26.200 209.200L26.200 215.200L-53.8 169Z" fill="#FF8159"/>'


def approved(shapes): shapes[213] += f'<path class="yes" d="M112 323L119 335L135 322" fill="none" stroke="{ORANGE}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'


def order(shapes):
    # The picture on the shop's site turns into a tick once the pointer has clicked.
    shapes[58] += (f'<g class="bought"><path d="M-34.6 166L41.6 210L41.6 152L-34.6 108Z" fill="{ORANGE}" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/>'
                   '<path d="M-17 153L-3 175L24 163" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>')
    shapes[89] += f'<path class="pointer" d="M-108 110l0 27l7 -6l5 11l6 -3l-5 -11l9 -1Z" fill="#fff" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>'


PROPS = {'scene-malaysia': delivery, 'floor-auto': machine, 'floor-run': approved, 'floor-found': order}

for name, (groups, css) in MOVES.items():
    for file in (OUT / f'{name}.svg', OUT / f'{name}-night.svg'):
        if not file.exists() or '<style>' in (svg := file.read_text()): continue
        head, body = re.match(r'(<svg[^>]*>)(.*)</svg>', svg, re.S).groups()
        if name == 'step-improve': head = head.replace('-283.1 -162 600.9 524', '-283.1 -178 600.9 540').replace('height="524"', 'height="540"')  # headroom for the block
        shapes = SHAPE.findall(body)
        count = len(''.join(shapes))
        assert count == len(body), f'{file}: unexpected markup'
        shapes = alive(shapes)
        if name in PROPS: PROPS[name](shapes)
        for first, last, cls in groups:
            shapes[first] = f'<g class="{cls}">' + shapes[first]
            shapes[last] += '</g>'
        file.write_text(head + style(css) + ''.join(shapes) + '</svg>')


def site():
    """The half-built block, with a crane that stands beside it and lowers a piece onto the roof."""
    for file in (OUT / 'step-build.svg', OUT / 'step-build-night.svg'):
        svg = file.read_text()
        if '<style>' in svg: continue
        head, body = re.match(r'(<svg[^>]*>)(.*)</svg>', svg, re.S).groups()
        shapes, wire = SHAPE.findall(body), '#7F8A8F' if 'night' in file.name else INK
        r = Room.__new__(Room); r.o = []
        X, Y, TOP, RISE = 22, 190, 290, 15
        out = lambda d, z: (X + d * .941, Y - d * .339, z)  # a point along the arm
        r.box(X - 13, Y - 13, 0, 26, 26, 9, r.WHITE)
        for z in range(9, 281, 34):
            for a, b, c in (((-8, 8), (8, 8), ORANGE), ((8, 8), (8, -8), '#C9401B')):
                r.line([(X + a[0], Y + a[1], z), (X + b[0], Y + b[1], z + 17), (X + a[0], Y + a[1], min(z + 34, 281))], c)
        for a, b in ((-8, 8), (8, -8), (8, 8)): r.line([(X + a, Y + b, 9), (X + a, Y + b, 281)], ORANGE, 2.6)
        mast, r.o = r.o, []
        r.box(X - 11, Y - 11, 281, 22, 22, 8, r.DARK)
        x, y, _ = out(26, 0); r.box(x - 9, y - 9, 266, 18, 18, 22, r.WHITE); r.poly([(x + 9, y - 6, 272), (x + 9, y + 6, 272), (x + 9, y + 6, 284), (x + 9, y - 6, 284)], '#FBDDD2', INK, 1.2)
        x, y, _ = out(-52, 0); r.box(x - 13, y - 13, TOP - 28, 26, 26, 28, ('#E4E7E5', '#C9CECC', '#AEB5B2'))
        steps = [out(d, TOP + (RISE if i % 2 else 0)) for i, d in enumerate(range(-66, 215, 14))]
        r.line([out(214, TOP), out(-66, TOP), out(-66, TOP + RISE), out(214, TOP + RISE), out(214, TOP)], ORANGE, 2.6); r.line(steps, ORANGE)
        peak = (X, Y, 346)
        r.line([out(-9, TOP + RISE), peak, out(9, TOP + RISE)], ORANGE, 2.6); r.line([out(-60, TOP + RISE), peak, out(150, TOP + RISE)], wire, 1.3)
        x, y, _ = out(155, 0); a, b, z = 48, 36, 136  # where the piece lands
        corners = [(x + i * a / 2, y + j * b / 2, z + 32) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
        r.group('trolley'); r.group('shade'); r.flat([(cx, cy, z) for cx, cy, _ in corners], INK, .16); r.end()
        r.line([out(149, TOP - 2), out(161, TOP - 2)], INK, 5)
        r.group('rope'); r.line([(x, y, TOP - 2), (x, y, z + 62)], wire, 1.6); r.end()
        r.group('load'); r.box(x - a / 2, y - b / 2, z, a, b, 32, r.HOT)
        for c in corners: r.line([(x, y, z + 62), c], INK, 1.3)
        r.end(); r.end()
        back = '%.1fpx,%.1fpx' % ((-.941 - .339) * .866 * 42, (-.941 + .339) * .5 * 42)
        css = ('.rope{transform-box:fill-box;transform-origin:top}' + loop('rope', '0%,24%{transform:scaleY(.522)}50%,66%{transform:none}88%,100%{transform:scaleY(.522)}', 8)
               + loop('load', '0%,24%{transform:translateY(-43px)}50%,66%{transform:none}88%,100%{transform:translateY(-43px)}', 8)
               + loop('shade', '0%,24%{opacity:.35}50%,66%{opacity:1}88%,100%{opacity:.35}', 8)
               + loop('trolley', f'0%,4%{{transform:translate({back})}}24%,88%{{transform:none}}100%{{transform:translate({back})}}', 8))
        # The old crane is shapes 20 to 51 and 98 to 113.
        file.write_text(head + style(css) + ''.join(shapes[:20] + mast + shapes[52:98] + r.o + alive(shapes[114:])) + '</svg>')


# ---------- extra rooms, on the same grid: x to the right, y to the left, z up ----------

class Room:
    WHITE, HOT, DARK = ('#fff', '#E4E7E5', '#C9CECC'), ('#FF8159', ORANGE, '#C9401B'), ('#4A535A', '#2B3238', INK)

    def __init__(self):
        self.o = []
        self.poly([(0, 360, -18), (480, 360, -18), (480, 360, 0), (0, 360, 0)], '#E3E6E4')
        self.poly([(480, 0, -18), (480, 360, -18), (480, 360, 0), (480, 0, 0)], '#C2C8C5')
        self.poly([(0, 0), (480, 0), (480, 360), (0, 360)], '#FFFFFF')
        for x in range(40, 480, 40): self.line([(x, 0), (x, 360)], '#DDE1DF', 1)
        for y in range(40, 360, 40): self.line([(0, y), (480, y)], '#DDE1DF', 1)
        self.poly(self.side(0, 360, 0, 150), '#F6F7F5'); self.poly(self.back(0, 480, 0, 150), '#fff')
        self.line([(0, 360, 0), (0, 360, 150), (0, 0, 150), (480, 0, 150), (480, 0, 0)], '#2B3238', 6)
        self.line([(0, 0, 0), (0, 0, 150)])

    @staticmethod
    def at(x, y, z=0): return f'{(x - y) * .8660254:.1f} {(x + y) * .5 - z:.1f}'
    def path(self, pts): return 'L'.join(self.at(*p) for p in pts)
    def poly(self, pts, fill, stroke=INK, w=1.6): self.o.append(f'<path d="M{self.path(pts)}Z" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round"/>')
    def flat(self, pts, fill, op=1): self.o.append(f'<path d="M{self.path(pts)}Z" fill="{fill}"' + (f' opacity="{op}"' if op < 1 else '') + '/>')
    def line(self, pts, c=INK, w=1.6): self.o.append(f'<path d="M{self.path(pts)}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>')
    def shadow(self, x, y, a, b): self.flat([(x, y + b * .4), (x + a, y + b * .4), (x + a + 36, y + b + 22), (x + 36, y + b + 22)], INK, .09)
    def group(self, cls): self.o.append(f'<g class="{cls}">')
    def end(self): self.o.append('</g>')
    @staticmethod
    def back(x0, x1, z0, z1, y=0): return [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)]
    @staticmethod
    def side(y0, y1, z0, z1, x=0): return [(x, y0, z0), (x, y1, z0), (x, y1, z1), (x, y0, z1)]

    def box(self, x, y, z, a, b, h, colours):
        top, left, right = colours
        self.poly([(x, y + b, z), (x + a, y + b, z), (x + a, y + b, z + h), (x, y + b, z + h)], left)
        self.poly([(x + a, y, z), (x + a, y + b, z), (x + a, y + b, z + h), (x + a, y, z + h)], right)
        self.poly([(x, y, z + h), (x + a, y, z + h), (x + a, y + b, z + h), (x, y + b, z + h)], top)

    def person(self, x, y, body):
        X, Y = self.at(x, y).split()
        self.o.append(f'<g transform="translate({X} {Y})"><ellipse cx="4.6" cy="0" rx="13.8" ry="6" fill="{INK}" opacity=".14"/><path d="M-6 -28.5V0M5.1 -28.5V1.4" stroke="{INK}" stroke-width="7.4" stroke-linecap="round"/><path d="M-11 -25.3V-48.3a11 10.1 0 0 1 22.1 0V-25.3Z" fill="{body}" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="0" cy="-67.6" r="9.2" fill="#fff" stroke="{INK}" stroke-width="1.6"/><path d="M-9.2 -67.6a9.2 9.2 0 0 1 18.4 0q-9.2 -5.5 -18.4 0Z" fill="{INK}" stroke="{INK}" stroke-width="1.6"/></g>')

    def save(self, name, css): (OUT / f'{name}.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-325.4 -154.8 754.8 598.8" width="754.8" height="598.8">' + style(css) + ''.join(alive(self.o)) + '</svg>')


def design():
    r = Room()
    r.poly(r.back(120, 420, 24, 130), '#fff'); r.poly(r.back(120, 420, 114, 130), '#2B3238')
    r.poly(r.back(138, 226, 38, 102), ORANGE); r.flat(r.back(156, 182, 50, 76), '#fff'); r.flat([(188, 0, 50), (212, 0, 50), (212, 0, 90), (188, 0, 76)], '#FBDDD2')
    for i, c in enumerate((INK, ORANGE, '#FBDDD2', '#D2D6D4')): r.group(f's{i}'); r.poly(r.back(244 + i * 40, 276 + i * 40, 72, 102), c); r.end()
    for z, x1, w in ((58, 396, 5), (48, 360, 3.4), (40, 376, 3.4)): r.line([(246, 0, z), (x1, 0, z)], INK if w > 4 else '#AEB5B2', w)
    r.poly(r.side(170, 320, 34, 124), '#fff'); r.flat(r.side(182, 308, 92, 114), '#E4E7E5'); r.flat(r.side(250, 308, 60, 84), ORANGE); r.flat(r.side(182, 240, 60, 84), '#FBDDD2')
    r.line([(0, 308, 50), (0, 200, 50)], '#AEB5B2', 3.4); r.line([(0, 308, 42), (0, 240, 42)], '#AEB5B2', 3.4)
    r.poly(r.side(80, 132, 30, 124), '#fff'); r.flat(r.side(88, 124, 88, 114), '#E4E7E5'); r.flat(r.side(88, 124, 60, 82), '#FBDDD2'); r.flat(r.side(88, 124, 40, 52), ORANGE)
    r.shadow(138, 180, 184, 76)
    for x, y in ((146, 150), (306, 150), (146, 240), (306, 240)): r.box(x, y, 0, 8, 8, 36, r.WHITE)
    r.box(138, 142, 36, 184, 114, 7, r.WHITE); r.poly([(164, 160, 43), (296, 160, 43), (296, 238, 43), (164, 238, 43)], '#FFF3EE', INK, 1.2)
    for a, b in (((178, 176), (282, 176)), ((178, 192), (250, 192)), ((178, 222), (236, 222))): r.line([(*a, 43), (*b, 43)], ORANGE, 2.4)
    r.flat([(256, 204, 43), (284, 204, 43), (284, 226, 43), (256, 226, 43)], ORANGE)
    r.person(92, 236, INK); r.person(236, 296, ORANGE)
    r.shadow(364, 126, 72, 40); r.box(364, 96, 0, 72, 60, 44, r.WHITE); r.group('sway'); r.box(376, 104, 44, 44, 40, 34, r.HOT); r.end()
    r.person(420, 250, '#fff')
    r.save('floor-design', SWAY + ''.join(loop(f's{i}', f'0%,{10 + i * 8}%{{opacity:.15}}{18 + i * 8}%,90%{{opacity:1}}100%{{opacity:.15}}', 7, 'linear') for i in range(4)))


def booking():
    r = Room()
    r.poly(r.back(130, 440, 14, 138), '#fff'); r.poly(r.back(130, 440, 116, 138), '#2B3238')
    fills = {(1, 0): '#C9CECC', (3, 0): '#FBDDD2', (0, 1): '#FBDDD2', (4, 1): '#C9CECC', (1, 2): '#FBDDD2', (5, 2): '#C9CECC', (3, 1): ORANGE}
    for row in range(3):
        for col in range(6):
            cell = r.back(140 + col * 49, 183 + col * 49, 82 - row * 31, 107 - row * 31)
            r.poly(cell, '#fff', '#C9CECC', 1)
            if (col, row) in fills:
                hot = fills[(col, row)] == ORANGE
                if hot: r.group('slot')
                r.flat(cell, fills[(col, row)])
                if hot: r.line([(300, 0, 63), (306, 0, 57), (318, 0, 70)], '#fff', 3.4); r.end()
    circle = lambda rad: [(0, 210 + rad * math.cos(a / 18 * math.pi), 92 + rad * math.sin(a / 18 * math.pi)) for a in range(36)]
    r.poly(circle(38), '#fff'); r.line([(0, 210, 92), (0, 210, 118)], INK, 4); r.line([(0, 210, 92), (0, 192, 84)], ORANGE, 4)
    r.shadow(150, 190, 190, 60); r.box(150, 180, 0, 190, 64, 52, r.WHITE)
    r.box(270, 194, 52, 44, 36, 20, r.DARK); r.poly([(276, 200, 72), (308, 200, 72), (308, 214, 72), (276, 214, 72)], '#FBDDD2', INK, 1.2)
    r.group('card'); r.poly([(196, 200, 60), (262, 200, 60), (262, 228, 60), (196, 228, 60)], ORANGE); r.poly([(196, 206, 60), (262, 206, 60), (262, 212, 60), (196, 212, 60)], INK, INK, .5); r.end()
    r.person(176, 300, ORANGE); r.person(300, 302, INK); r.person(400, 120, '#fff')
    r.save('floor-booking', loop('card', '0%,14%{transform:translate(-26px,-15px)}40%,66%{transform:translate(10px,5.8px)}100%{transform:translate(-26px,-15px)}', 6)
           + loop('slot', '0%,42%{opacity:0}48%,94%{opacity:1}100%{opacity:0}', 6, 'linear'))


def chat():
    r = Room()
    # a list on the wall: messages dealt with
    r.poly(r.back(210, 440, 20, 134), '#fff'); r.poly(r.back(210, 440, 116, 134), '#2B3238')
    for i in range(4):
        z = 96 - i * 22; r.line([(262, 0, z), (400 - i * 22 % 60, 0, z)], '#C9CECC', 4)
        r.group(f't{i}'); r.line([(226, 0, z), (233, 0, z - 7), (246, 0, z + 8)], ORANGE, 4); r.end()
    r.poly(r.side(90, 300, 40, 120), '#fff'); r.flat(r.side(104, 286, 92, 108), '#E4E7E5'); r.flat(r.side(180, 286, 54, 80), '#FBDDD2'); r.flat(r.side(104, 168, 54, 80), '#E4E7E5')
    # a phone taller than the people
    r.shadow(170, 150, 130, 40); r.box(160, 150, 0, 132, 14, 230, r.DARK)
    face = lambda x0, x1, z0, z1: r.back(x0, x1, z0, z1, 164)
    r.poly(face(168, 284, 10, 220), '#fff'); r.flat(face(168, 284, 196, 220), '#2B3238'); r.line([(178, 164, 208), (222, 164, 208)], '#fff', 5)
    for i, (x0, x1, z0, z1, c) in enumerate(((176, 246, 158, 186, '#E4E7E5'), (206, 276, 118, 148, ORANGE), (176, 236, 80, 108, '#E4E7E5'), (198, 276, 40, 70, '#FBDDD2'))):
        r.group(f'c{i}'); r.poly(face(x0, x1, z0, z1), c)
        ink = '#fff' if c == ORANGE else INK
        r.line([(x0 + 9, 164, (z0 + z1) / 2 + 5), (x1 - 12, 164, (z0 + z1) / 2 + 5)], ink, 3.4); r.line([(x0 + 9, 164, (z0 + z1) / 2 - 5), (x1 - 28, 164, (z0 + z1) / 2 - 5)], ink, 3.4); r.end()
    r.person(130, 262, ORANGE); r.person(260, 290, INK); r.person(392, 170, '#fff')
    # a paper plane carrying the reply
    r.group('plane'); r.poly([(330, 250, 96), (402, 226, 112), (352, 232, 92)], '#fff'); r.poly([(352, 232, 92), (402, 226, 112), (358, 250, 78)], '#FF8159'); r.poly([(352, 232, 92), (358, 250, 78), (346, 244, 84)], '#C9401B'); r.end()
    r.save('floor-chat', ''.join(appear(f'c{i}', s) for i, s in enumerate((4, 20, 38, 54))) + ''.join(appear(f't{i}', s) for i, s in enumerate((10, 26, 44, 60)))
           + loop('plane', '0%,56%{opacity:0;transform:translate(10px,-20px)}62%{opacity:1}86%{opacity:1}94%,100%{opacity:0;transform:translate(110px,-90px)}', 8, 'ease-in'))


# ---------- footer: a street made of the things in the other drawings ----------

def street(night):
    ink = '#7F8A8F' if night else INK
    W, L, G, D = ('#232B31', '#1E262B', '#2B343A', '#39434A') if night else ('#fff', '#F6F7F5', '#E4E7E5', '#D2D6D4')
    glass, lit = ('#39434A', '#FFB59C') if night else ('#D2D6D4', '#FBDDD2')
    dark, face = ('#0F1316', '#D2D6D4') if night else (INK, '#fff')
    base, o, n = 330, [], [0]
    add = o.append
    def shape(d, f=W, w=1.6): add(f'<path d="{d}" fill="{f}" stroke="{ink}" stroke-width="{w}" stroke-linejoin="round"/>')
    def rect(x, y, a, b, f=W, w=1.6): add(f'<rect x="{x:g}" y="{y:g}" width="{a:g}" height="{b:g}" fill="{f}" stroke="{ink}" stroke-width="{w}"/>')
    def line(d, c=None, w=1.6): add(f'<path d="{d}" fill="none" stroke="{c or ink}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>')
    def windows(x, y, cols, rows, dx, dy, a=8, b=11):
        for i in range(cols):
            for j in range(rows):
                n[0] += 1; on = n[0] * 7 % (5 if night else 9) == 0
                add(f'<rect x="{x + i * dx:g}" y="{y + j * dy:g}" width="{a}" height="{b}" fill="{lit if on else glass}"/>')
    def block(x, w, h, f=L): rect(x, base - h, w, h, f); windows(x + 11, base - h + 16, int((w - 12) // 18), int((h - 30) // 23), 18, 23)
    def tree(x, r=14): add(f'<g class="tree" style="animation-delay:-{x * .7 % 3:.1f}s">'); line(f'M{x} {base}V{base - r * 1.6:g}'); add(f'<ellipse cx="{x}" cy="{base - r * 2.2:g}" rx="{r}" ry="{r * 1.25:g}" fill="{G}" stroke="{ink}" stroke-width="1.6"/>'); add('</g>')
    def person(x, body): add(f'<g class="who" style="animation-delay:-{x * .7 % 3:.1f}s"><g transform="translate({x} {base})"><path d="M-5 -24V-3M5 -24V-3" stroke="{dark}" stroke-width="6.4" stroke-linecap="round"/><path d="M-9.6 -22V-41a9.6 9 0 0 1 19.2 0V-22Z" fill="{body}" stroke="{ink}" stroke-width="1.6"/><circle cy="-58" r="8" fill="{face}" stroke="{ink}" stroke-width="1.6"/><path d="M-8 -58a8 8 0 0 1 16 0q-8 -5 -16 0Z" fill="{dark}" stroke="{ink}" stroke-width="1.6"/></g></g>')

    for x, w, h in ((24, 84, 150), (120, 66, 212), (412, 84, 176), (742, 102, 236), (858, 66, 158), (1010, 84, 196), (1496, 66, 170), (1576, 102, 224), (1980, 84, 188), (2078, 66, 140), (2290, 84, 176)): block(x, w, h)
    # the shopfront whose window is a website
    rect(204, 206, 192, 124); rect(204, 192, 192, 14, G)
    for i in range(8): shape(f'M{204 + i * 24} 222h24v22q-12 14 -24 0Z', ORANGE if i % 2 == 0 else W)
    rect(216, 262, 104, 56, W); rect(224, 270, 40, 7, G, .8); rect(224, 284, 26, 10, ORANGE, .8); rect(276, 268, 36, 42, lit, .8); rect(338, 262, 44, 68, D)
    # a row of outlets
    for i in range(4):
        x = 514 + i * 54; rect(x, 236, 54, 94); shape(f'M{x - 4} 236L{x + 9} 212H{x + 45}L{x + 58} 236Z', D); windows(x + 10, 246, 2, 1, 20, 12, 14, 20); rect(x, 276, 54, 9, ORANGE if i == 1 else dark, 1.2); rect(x + 10, 294, 34, 36, G, 1.2)
    # the depot and its van
    shape('M1116 330V228L1236 200L1356 228V330Z'); rect(1116, 236, 240, 16, ORANGE)
    for x in (1134, 1208, 1282):
        rect(x, 268, 60, 62, G)
        for y in range(278, 328, 10): line(f'M{x} {y}h60', D, 1.2)
    # the part being built
    rect(1744, 156, 132, 174, ORANGE)
    for y in (180, 210, 240, 270, 300): line(f'M1756 {y}H1864', '#C9401B', 6)
    for x in (1750, 1789, 1828, 1864): rect(x, 116, 7, 40, G)
    rect(1738, 106, 144, 10)
    line('M1912 330V26M1928 330V26', ORANGE, 2.6)
    for y in range(34, 326, 16): line(f'M1912 {y}L1928 {y + 14}', ORANGE, 1.6)
    line('M1690 26H1990M1920 4L1698 26M1920 4L1984 26M1920 26V4', ORANGE, 2.6); rect(1956, 26, 30, 24, D)
    add('<g class="rope">'); line('M1796 28V62'); add('</g><g class="load">'); line('M1796 62L1776 76M1796 62L1816 76'); rect(1768, 76, 56, 24, ORANGE); add('</g>')
    # the finished one, with room to grow
    rect(2160, 150, 118, 180); windows(2174, 168, 5, 6, 21, 25, 10, 14); add(f'<rect x="2160" y="102" width="118" height="48" fill="none" stroke="{ink}" stroke-width="1.6" stroke-dasharray="6 5"/>')
    for x in (12, 400, 506, 940, 962, 986, 1106, 1376, 1398, 1688, 1706, 1964, 2152, 2388): tree(x, 11 + x % 5)
    person(186, W); person(462, ORANGE); person(1440, ORANGE); person(1470, W); person(2112, dark)
    add('<g class="van">'); rect(738, 266, 92, 52); rect(738, 284, 92, 12, ORANGE, 1.2); shape('M830 280h26l18 20v18h-44Z', ORANGE); shape('M838 286h15l10 14h-25Z', G, 1.2)
    for x in (762, 848): add(f'<circle cx="{x}" cy="319" r="11" fill="{dark}" stroke="{ink}" stroke-width="1.6"/><circle cx="{x}" cy="319" r="4" fill="{W}"/>')
    add('</g>'); line(f'M0 {base}H2400', w=2)
    css = ('.rope{transform-box:fill-box;transform-origin:top}' + loop('rope', '0%,12%{transform:scaleY(.3)}50%,62%{transform:none}100%{transform:scaleY(.3)}', 6) + loop('load', '0%,12%{transform:translateY(-24px)}50%,62%{transform:none}100%{transform:translateY(-24px)}', 6)
           + loop('van', '0%{opacity:0;transform:translateX(-40px)}8%{opacity:1}92%{opacity:1}100%{opacity:0;transform:translateX(420px)}', 11))
    (OUT / f'street{"-night" if night else ""}.svg').write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 332" width="2400" height="332">{style(css)}{"".join(o)}</svg>')


site(); design(); booking(); chat(); street(False); street(True)
