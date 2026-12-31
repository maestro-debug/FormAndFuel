#!/usr/bin/env python3
"""Rebuild recipe/exercise/info pages and preview images.  Needs: pip install beautifulsoup4 pillow, and Node.
Run from the repository root:  python3 tools/build.py"""
import json, re, html, subprocess, random, textwrap
from pathlib import Path
from bs4 import BeautifulSoup
from PIL import Image, ImageDraw, ImageFont, ImageOps
from poses import GYM, frames

BASE = 'https://maestro-debug.github.io/FormAndFuel/site/'   # change this if you move to another domain
ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
E = lambda s: html.escape(str(s), quote=True)
DARK, MINT, CREAM, JADE = '#122b23', '#d9f58b', '#f6f3e9', '#15523c'

def font(size):
    for f in ['/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf', 'DejaVuSans-Bold.ttf', 'arialbd.ttf']:
        try: return ImageFont.truetype(f, size)
        except OSError: pass
    return ImageFont.load_default(size)

# ---- illustrations ----------------------------------------------------------
FOOD = [('chicken|turkey','#d9a066'),('salmon','#f0856a'),('tuna|sardine','#c9a58f'),('tofu|tempeh','#f1e3b5'),
 ('egg','#ffd14d'),('rice|oats','#f4efdc'),('pasta|wrap','#e8c46c'),('lentil','#c96f3a'),('black bean|kidney','#5a3440'),
 ('chickpea|peanut','#c9964f'),('bean','#6f9d45'),('broccoli|spinach|okra|courgette|cucumber|cabbage|avocado|mint','#4f8f4a'),
 ('tomato|pepper|paprika|beetroot','#c94f3d'),('carrot|pumpkin|mango|papaya','#ef8f35'),('lemon|lime|banana','#f2d544'),
 ('yogurt|feta','#fbf8ee'),('apple|berr','#9a3f68')]

def colours(ingredients):
    found = []
    for item in ingredients.split(';'):
        for pattern, colour in FOOD:
            if re.search(pattern, item.lower()):
                if colour not in found: found.append(colour)
                break
    return found or ['#6f9d45']

def bowl(draw, cx, cy, r, ingredients, seed):
    rnd, cs = random.Random(seed), colours(ingredients)
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], fill='#fffdf5')
    draw.ellipse([cx-r*.9, cy-r*.9, cx+r*.9, cy+r*.9], fill='#e6eddf')
    step = 360 / len(cs)
    for i, c in enumerate(cs):
        draw.pieslice([cx-r*.82, cy-r*.82, cx+r*.82, cy+r*.82], i*step-90, (i+1)*step-90, fill=c)
        for _ in range(16):
            from math import radians, sin, cos, sqrt
            a = radians(i*step - 90 + rnd.uniform(.12, .88)*step); d = r * .76 * sqrt(rnd.uniform(.05, 1)); s = r*.055
            x, y = cx + d*cos(a), cy + d*sin(a)
            draw.ellipse([x-s, y-s, x+s, y+s], fill=c, outline=DARK, width=2)

def figure(draw, frame, x, y, k):
    P = lambda p: (x + p[0]*k, y + p[1]*k)
    for n in re.findall(r'M([^M]+)', frame.get('d', '')):           # lab props
        cur = None
        for cmd, args in re.findall(r'([LHV]?)\s*([\d.,\s-]+)', n):
            v = [float(q) for q in re.findall(r'-?[\d.]+', args)]
            new = (v[0], cur[1]) if cmd == 'H' else (cur[0], v[0]) if cmd == 'V' else (v[0], v[1])
            if cur: draw.line([P(cur), P(new)], fill='#83a697', width=int(3*k))
            cur = new
    for cls, pts in frame['l']:
        colour, w = {'floor':('#83a697',3), 'far':('#77968b',7), 'spot':(MINT,5), 'limb':('#eff5df',9)}[cls]
        draw.line([P(p) for p in pts], fill=colour, width=int(w*k), joint='curve')
    hx, hy = P(frame['h']); draw.ellipse([hx-12*k, hy-12*k, hx+12*k, hy+12*k], fill='#edf6e5')
    for wx, wy, r in frame['w']:
        a, b = P((wx, wy)); draw.ellipse([a-r*k, b-r*k, a+r*k, b+r*k], fill=DARK, outline='#fffdf5', width=int(2*k))

def og(name, title, kind, art=None):
    im = Image.new('RGB', (1200, 630), DARK); d = ImageDraw.Draw(im)
    if art: art(im, d)
    d.text((60, 56), 'Form & Fuel', font=font(34), fill=MINT)
    lines = textwrap.wrap(title, 15 if art else 24)
    y = 315 - len(lines)*38
    for line in lines:
        d.text((60, y), line, font=font(64), fill=CREAM); y += 78
    d.text((60, 540), kind, font=font(28), fill='#b8cabb')
    (SITE/'og').mkdir(exist_ok=True); im.save(SITE/'og'/f'{name}.png', optimize=True)

# ---- page shell ---------------------------------------------------------------
NAV = [('index.html','Home'),('workouts.html','Workouts'),('meals.html','Meal prep'),('nutrition.html','Nutrition'),
       ('supplements.html','Supplements'),('anatomy.html','Anatomy'),('planner.html','Plan builder')]
def foot_links(prefix):
    return f'<nav class="foot-links" aria-label="Site information"><a href="{prefix}about.html">About</a><a href="{prefix}privacy.html">Privacy</a><a href="{prefix}contact.html">Contact</a></nav>'

def page(path, title, desc, image, body, current='', scripts=(), extra_head=''):
    up = '../' if '/' in path else ''
    url = BASE + path
    nav = ''.join(f'<a href="{up}{h}"{" aria-current=\"page\"" if h==current else ""}>{n}</a>' for h,n in NAV)
    meta = f'''<meta property="og:type" content="website"><meta property="og:site_name" content="Form &amp; Fuel">
<meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(desc)}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}og/{image}.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="{url}">'''
    js = ''.join(f'<script defer src="{up}{s}"></script>' for s in scripts)
    out = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(title)} | Form &amp; Fuel</title><meta name="description" content="{E(desc)}">
{meta}
<link rel="stylesheet" href="{up}style.css"><link rel="stylesheet" href="{up}responsive.css"><link rel="stylesheet" href="{up}pages.css">{js}{extra_head}</head>
<body class="guide-page"><a class="skip" href="#main">Skip to content</a>
<header><div class="wrap top"><a class="brand" href="{up}index.html"><span>F/F</span> Form &amp; Fuel</a><nav aria-label="Main">{nav}</nav></div></header>
<main class="wrap page-body" id="main">{body}</main>
<footer><div class="wrap foot"><div><b>Form &amp; Fuel</b><p>Free fitness education by MaestroX Ltd.</p></div>{foot_links(up)}</div></footer></body></html>
'''
    p = SITE/path; p.parent.mkdir(exist_ok=True); p.write_text(out, encoding='utf-8')
    URLS.append(url)

URLS = []

# ---- recipes ------------------------------------------------------------------
def recipes():
    text = (SITE/'meals.html').read_text(encoding='utf-8')
    soup = BeautifulSoup(text, 'html.parser')
    for a in soup.select('#recipes article'):
        rid, name = a['id'], a.h2.get_text(strip=True)
        ing = a['data-base-ingredients']
        detail = ''.join(str(p) for p in a.details.find_all('p', recursive=False))
        meta = a.select_one('.meal-meta').get_text(' ', strip=True)
        tags = str(a.select_one('.meal-tags') or '')
        photo = SITE/'photos'/f'{rid}.jpg'
        art_path = SITE/'art'/f'{rid}.webp'; art_path.parent.mkdir(exist_ok=True)
        if photo.exists():
            src, alt = f'photos/{rid}.jpg', name
            shot = ImageOps.exif_transpose(Image.open(photo)).convert('RGB')
        else:
            src, alt = f'art/{rid}.webp', f'Illustration of the ingredients in {name}'
            big = Image.new('RGB', (800, 420), '#dfe8d5'); bowl(ImageDraw.Draw(big), 400, 210, 190, ing, rid)
            big.save(art_path, quality=85); shot = None
        def art(im, d, shot=shot, ing=ing, rid=rid):
            if shot: im.paste(ImageOps.fit(shot, (560, 630)), (640, 0))
            else: bowl(d, 940, 315, 215, ing, rid)
        og(f'recipe-{rid}', name, 'Meal prep recipe', art)
        ld = {'@context':'https://schema.org','@type':'Recipe','name':name,'recipeYield':'3 portions',
              'recipeIngredient':ing.split('; ')}
        if photo.exists(): ld['image'] = BASE+src
        ld_tag = '<script type="application/ld+json">' + json.dumps(ld).replace('<','\\u003c') + '</script>'
        body = f'''<h1>{E(name)}</h1><p>{E(meta)}</p>{tags}
<img class="recipe-art" src="../{src}" alt="{E(alt)}" width="800" height="420">
{detail}<p><a href="../meals.html#{rid}">Change portions in the recipe library</a></p>
<p><a href="../meals.html#batch-safety">Meal storage tips</a></p>'''
        desc = f'{name}: ingredients, method and prep tips for 3 portions. {meta.split("·")[0].strip()}.'
        page(f'recipes/{rid}.html', name, desc, f'recipe-{rid}', body, 'meals.html', extra_head=ld_tag)
        # card in the library: image + link (only once)
        block = re.search(rf'<article\b[^>]*\bid="{re.escape(rid)}"[^>]*>.*?</article>', text, re.S).group(0)
        new = re.sub(r'<img class="recipe-art"[^>]*>', '', block)
        img = f'<img class="recipe-art" src="{src}" alt="{E(alt)}" width="800" height="420" loading="lazy">'
        new = re.sub(r'(<article\b[^>]*>)', lambda m: m.group(1)+img, new, count=1)
        if f'recipes/{rid}.html' not in new:
            new = re.sub(r'<h2>(.*?)</h2>', lambda m: f'<h2><a href="recipes/{rid}.html">{m.group(1)}</a></h2>', new, count=1, flags=re.S)
        text = text.replace(block, new)
    (SITE/'meals.html').write_text(text, encoding='utf-8')

# ---- exercises ----------------------------------------------------------------
def exercises():
    lab = json.loads(subprocess.check_output(['node', str(ROOT/'tools'/'lab_frames.js')]))
    moves = json.loads(subprocess.check_output(['node','-e',
        f"process.stdout.write(JSON.stringify(new Function(require('fs').readFileSync({json.dumps(str(SITE/'moves.js'))},'utf8')+';return MOVES')()))"]))
    anims = {**lab, **{k: frames(f) for k, f in GYM.items()}}
    (SITE/'anim-data.js').write_text('const ANIMS = ' + json.dumps(anims, separators=(',',':')) + ';\n', encoding='utf-8')
    def box(key, name, auto=False):
        return f'<div class="anim" data-anim="{key}" data-name="{E(name)}"{" data-autoplay" if auto else ""}></div>'
    note = '<p class="muted">The animation is a simplified illustration of the movement, not exact anatomy or coaching.</p>'
    scripts = ('anim-data.js', 'anim.js')
    def make(key, name, desc, content):
        fr = anims[key][-1]
        og(f'exercise-{key}', name, 'Exercise guide', lambda im, d: figure(d, fr, 500, 40, 2.1))
        page(f'exercises/{key}.html', name, desc, f'exercise-{key}',
             f'<h1>{E(name)}</h1>{box(key, name, True)}{note}{content}', 'workouts.html', scripts)

    text = (SITE/'workouts.html').read_text(encoding='utf-8')
    soup = BeautifulSoup(text, 'html.parser')
    for d in soup.select('details[data-gym]'):
        key, name = d['id'], d.summary.strong.get_text(strip=True)
        dl = str(d.dl)
        muscles = str(d.find('a', href=re.compile(r'^anatomy'))['href'])
        start = d.dl.find('dt', string='Starting position').find_next('dd').get_text()
        make(key, name, f'{name}: {start}', f'{dl}<p><a href="../{muscles}">See the muscles involved</a></p><p><a href="../workouts.html#{key}">Back to the exercise library</a></p>')
        if f'data-anim="{key}"' not in text:
            block = re.search(rf'<details\b[^>]*\bid="{key}"[^>]*>.*?</details>', text, re.S).group(0)
            add = box(key, name) + f'<p><a href="exercises/{key}.html">Open this exercise on its own page</a></p>'
            text = text.replace(block, block.replace('<dl>', add+'<dl>', 1))
    for key, m in moves.items():
        steps = ''.join(f'<li>{E(s)}</li>' for s in m['steps'])
        make(key, m['name'], f"{m['name']}: {m['purpose']}", f'''<p>{E(m['purpose'])}</p><p><b>Equipment:</b> {E(m['equip'])}<br><b>Works:</b> {E(m['muscles'])}</p>
<ol>{steps}</ol><p><b>Watch for:</b> {E(m['cue'])}</p><p><a href="{E(m['source'])}">Technique reference</a></p>
<p><a href="../workouts.html?move={key}">Open in the movement lab</a></p>''')
    if 'id="exercise-pages"' not in text:
        links = ''.join(f'<li><a href="exercises/{k}.html">{E(m["name"])}</a></li>' for k, m in moves.items())
        text = text.replace('</main>', f'<section id="exercise-pages"><h2>Movement guide pages</h2><ul class="lab-links">{links}</ul></section></main>')
    if 'src="anim.js"' not in text:
        text = text.replace('</head>', '<link href="pages.css" rel="stylesheet"/><script defer="" src="anim-data.js"></script><script defer="" src="anim.js"></script></head>')
    (SITE/'workouts.html').write_text(text, encoding='utf-8')

# ---- About, Privacy, Contact ----------------------------------------------------
def info():
    repo = 'https://github.com/maestro-debug/FormAndFuel'
    pages = {
 'about': ('About', 'What Form & Fuel is and who publishes it.', '''<h1>About Form &amp; Fuel</h1>
<p>Form &amp; Fuel is a free fitness resource by MaestroX Ltd. It brings together exercise guides, meal prep recipes, nutrition and supplement explainers, a muscle atlas and a starter plan builder.</p>
<p>The aim is simple: learn the moves, prep your meals, and build a week that fits your routine.</p>
<h2>What it isn’t</h2><p>The content is general education for adults. It isn’t medical advice, a diagnosis or a personal coaching programme. If you have pain, an injury or a health condition, ask a qualified professional before changing how you train or eat.</p>
<h2>Sources</h2><p>Guides link to their references where they are used, so you can check them yourself.</p>'''),
 'privacy': ('Privacy', 'What Form & Fuel stores and what it does not.', '''<h1>Privacy</h1><p>Last updated 31 December 2026.</p>
<p>Form &amp; Fuel has no accounts, adverts or analytics scripts, and it does not set cookies of its own.</p>
<h2>The plan builder</h2><p>The measurements you type are used in your browser to show your results. The site does not send them anywhere.</p>
<p>If you choose to save your menu and routine, they are kept in your browser’s local storage on that device. Use the delete option in the plan builder, or clear this site’s data in your browser, to remove them.</p>
<h2>Hosting</h2><p>The site is currently served by GitHub Pages. GitHub may log technical data such as your IP address for security. See <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub’s privacy statement</a>.</p>
<h2>Links to other sites</h2><p>Reference links open other websites, which have their own privacy policies.</p>
<h2>Questions</h2><p>See the <a href="contact.html">contact page</a>.</p>'''),
 'contact': ('Contact', 'How to report a problem or suggest something for Form & Fuel.', f'''<h1>Contact</h1>
<p>Found a mistake, a broken link or something unclear? Have a recipe or exercise to suggest?</p>
<p><a class="cta" href="{repo}/issues/new">Open an issue on GitHub</a></p>
<p>You need a free GitHub account, and what you post is public. Please don’t include health details or other personal information.</p>''')}
    for key, (title, desc, body) in pages.items():
        og(key, title, 'Form & Fuel')
        page(f'{key}.html', title, desc, key, body)

def footers_and_previews():
    main = {'index':'Free fitness guides','workouts':'Workouts','meals':'Meal prep','nutrition':'Nutrition',
            'supplements':'Supplements','anatomy':'Anatomy','planner':'Plan builder'}
    for key, label in main.items():
        p = SITE/f'{key}.html'; t = p.read_text(encoding='utf-8')
        og(f'page-{key}', label if key != 'index' else 'Train with purpose. Eat with a plan.', 'Form & Fuel')
        if 'class="foot-links"' not in t:
            if key == 'index': t = t.replace('by MaestroX Ltd.</div></footer>', 'by MaestroX Ltd.'+foot_links('')+'</div></footer>')
            else:
                i = t.rfind('</div></footer>'); t = t[:i] + foot_links('') + t[i:]
        if 'pages.css' not in t: t = t.replace('</head>', '<link href="pages.css" rel="stylesheet"></head>')
        if 'property="og:title"' not in t:
            title = html.unescape(re.search(r'<title>(.*?)</title>', t, re.S).group(1))
            m = BeautifulSoup(t, 'html.parser').find('meta', attrs={'name':'description'})
            url = BASE + ('' if key == 'index' else f'{key}.html')
            tags = f'<meta property="og:type" content="website"><meta property="og:title" content="{E(title)}"><meta property="og:description" content="{E(m["content"] if m else title)}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}og/page-{key}.png"><meta name="twitter:card" content="summary_large_image">'
            t = t.replace('</head>', tags+'</head>')
        p.write_text(t, encoding='utf-8')
        URLS.append(BASE + ('' if key == 'index' else f'{key}.html'))

recipes(); exercises(); info(); footers_and_previews()
(SITE/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    ''.join(f'<url><loc>{u}</loc></url>\n' for u in URLS) + '</urlset>\n', encoding='utf-8')
print(len(URLS), 'pages')
