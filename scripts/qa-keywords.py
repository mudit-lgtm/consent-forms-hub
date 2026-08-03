"""Fix 3 / Fix 4 audit: primary keyword placement + tier-1 hygiene."""
import re, glob, json, sys

FILES = sorted(glob.glob("src/content/*/*.ts"))

def field(src, name):
    m = re.search(rf'^  {name}:\s*$\n\s*"((?:[^"\\]|\\.)*)"', src, re.M)
    if m:
        return m.group(1)
    m = re.search(rf'^  {name}: "((?:[^"\\]|\\.)*)"', src, re.M)
    return m.group(1) if m else None

BANNED = ["amosup","aadhaar","nsfas","sassa","hdfc","gpsc","kseb","apaar",
          "laxmi bhandar","ojas","ircc","learning licence","rupee","₹","lakh","crore"]
FLUFF = ["in today's world","in today’s world","in this day and age","it is important to note that consent is",
         "consent is important","at the end of the day"]

rows = []
for f in FILES:
    src = open(f).read()
    pk = field(src, "primaryKeyword")
    if not pk:
        rows.append((f, ["no primaryKeyword"])); continue
    k = pk.lower()
    words = k.split()
    def has(t):
        t = (t or "").lower()
        return k in t or all(w in t for w in words)
    problems = []
    h1, mt, md, alt = field(src,"h1"), field(src,"metaTitle"), field(src,"metaDescription"), field(src,"imageAlt")
    lede = " ".join(re.findall(r'"((?:[^"\\]|\\.)*)"', src.split("lede: [")[1].split("],")[0])) if "lede: [" in src else ""
    first100 = " ".join((h1 or "").split() + lede.split()[:100])
    h2s = " || ".join(re.findall(r'h2: "((?:[^"\\]|\\.)*)"', src))
    for label, val in [("H1",h1),("first100",first100),("H2",h2s),("metaTitle",mt),("metaDescription",md),("imageAlt",alt)]:
        if not has(val):
            problems.append(f"keyword missing in {label}")
    low = src.lower()
    for b in BANNED:
        if b in low: problems.append(f"BANNED term: {b}")
    for fl in FLUFF:
        if fl in low: problems.append(f"fluff: {fl}")
    if "hreflang: true" not in src: problems.append("no hreflang")
    rows.append((f, problems))

fails = [(f,p) for f,p in rows if p]
print(f"pages={len(rows)} pass={len(rows)-len(fails)} fail={len(fails)}")
for f,p in fails:
    print(" -", f, "::", "; ".join(p))
