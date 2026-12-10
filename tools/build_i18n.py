"""Build translated home pages from the English index.html.

Usage: python3 build_i18n.py  (run after any change to index.html)
Each language module holds the translated snippet for every key in en.EN.
"""
import importlib, os, re, sys, json

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
REPO = os.path.dirname(HERE)
SITE = "https://geowin.vercel.app"
from en import EN
import new_tr
for _k in new_tr.OBSOLETE:
    EN.pop(_k, None)

LANGS = ["zh_hant", "th", "id_", "vi"]


def sub_once(s, old, new, what):
    if old not in s:
        raise SystemExit(f"[{what}] not found: {old[:70]!r}")
    return s.replace(old, new)


def build(modname):
    m = importlib.import_module(modname)
    missing = set(EN) - set(m.TR)
    extra = set(m.TR) - set(EN) - set(new_tr.OBSOLETE)
    if missing or extra:
        raise SystemExit(f"{modname}: missing {missing} extra {extra}")
    s = open(os.path.join(REPO, "index.html"), encoding="utf-8").read()
    url = f"{SITE}/{m.PATH}"

    # Head
    s = sub_once(s, '<html lang="en" class="en-home">', f'<html lang="{m.LANG}" class="en-home">', "lang")
    s = re.sub(r"<title>.*?</title>", f"<title>{m.META['title']}</title>", s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{m.META["description"]}">', s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{m.META["og_title"]}">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{m.META["og_description"]}">\n  <meta property="og:locale" content="{m.OG_LOCALE}">', s, count=1)
    s = sub_once(s, f'<meta property="og:url" content="{SITE}/">', f'<meta property="og:url" content="{url}">', "og:url")
    s = sub_once(s, f'<link rel="canonical" href="{SITE}/">', f'<link rel="canonical" href="{url}">', "canonical")
    if m.FONT:
        s = sub_once(s, '  <link rel="stylesheet" href="/styles.css">', f'  <link href="{m.FONT}" rel="stylesheet">\n  <link rel="stylesheet" href="/styles.css">', "font")
    # The FAQ structured data stays on the English page only (its text is English).
    s, n = re.subn(r'\n  <script type="application/ld\+json">\n  \{\n    "@context": "https://schema.org",\n    "@type": "FAQPage".*?</script>', "", s, count=1, flags=re.S)
    if n != 1:
        raise SystemExit("FAQ JSON-LD not found")

    # Body text, longest snippets first so no short one cuts into a longer one
    pairs = [(EN[k], m.TR[k], f"{modname}:{k}") for k in EN] + [(a, b, f"{modname}:new") for a, b in new_tr.pairs(modname, s)]
    for a, b, what in sorted(pairs, key=lambda p: -len(p[0])):
        s = sub_once(s, a, b, what)

    # Logo goes to this language's home
    s = sub_once(s, '<a class="logo" href="/"', f'<a class="logo" href="/{m.PATH}"', "logo")
    # Language menu
    s = sub_once(s, '<summary aria-label="Language: English">EN</summary>', f'<summary aria-label="{m.META["lang_aria"]}">{m.CODE}</summary>', "menu summary")
    s = sub_once(s, ' aria-current="true">English</a>', '>English</a>', "menu current en")
    s = sub_once(s, f'lang="{m.LANG}">{m.NAME}</a>', f'lang="{m.LANG}" aria-current="true">{m.NAME}</a>', "menu current")
    # Note on reply language, under the "what happens next" list
    s = sub_once(s, '</ol>\n        </div>\n        <form class="contact-form"', f'</ol>\n          <p class="reply-lang">{m.REPLY_NOTE}</p>\n        </div>\n        <form class="contact-form"', "reply note")
    # Page text for the script
    s = sub_once(s, '  <script src="/script.js" defer></script>', f'  <script>window.GEOWIN_T = {m.T};</script>\n  <script src="/script.js" defer></script>', "script")

    out = os.path.join(REPO, m.PATH, "index.html")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    open(out, "w", encoding="utf-8").write(s)
    # Leftover English check (visible text only, rough)
    body = re.sub(r"<script.*?</script>", "", s.split("<body>", 1)[1], flags=re.S)
    text = re.sub(r"<[^>]+>", " ", body)
    words = [w for w in re.findall(r"[A-Za-z][a-z]{3,}", text)]
    return out, words


if __name__ == "__main__":
    for mod in LANGS:
        out, words = build(mod)
        print(out, "| latin words left:", len(words))
