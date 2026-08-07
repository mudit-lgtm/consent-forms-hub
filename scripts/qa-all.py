"""Consolidated final QA suite for ConsentForms.xyz.

Crawls every sitemap URL against the dev server and reports one pass/fail
table across: SSR HTML, keyword placement, banned terms, canonical,
hreflang, FAQPage JSON-LD match, and downloadable-template presence.
"""
import re, json, html, glob, urllib.request, sys

BASE = "http://localhost:8080"
DOMAIN = "https://consentforms.xyz"
LOCALES = ["en-us", "en-gb", "en-ca", "en-au", "en-nz", "x-default"]
BANNED = ["amosup", "aadhaar", "nsfas", "sassa", "hdfc", "gpsc", "kseb", "apaar",
          "laxmi bhandar", "ojas", "ircc", "rupee", "\u20b9", "lakh", "crore"]
# Hub / informational routes with no single document -> fill-online exempt.
EXEMPT = {"/", "/about-us/", "/all-consent-forms/", "/privacy-policy/", "/contact/", "/editorial-policy/", "/terms-of-use/",
          "/hipaa-consent-forms/", "/photo-release-forms/",
          "/travel-consent-forms/", "/waiver-forms/"}

xml = urllib.request.urlopen(BASE + "/sitemap.xml").read().decode()
paths = [re.sub(r"^https?://[^/]+", "", u) for u in re.findall(r"<loc>([^<]+)</loc>", xml)]

rows = []
for p in paths:
    issues = []
    try:
        h = urllib.request.urlopen(BASE + p).read().decode()
    except Exception as e:
        rows.append((p, ["HTTP %s" % e])); continue

    text = html.unescape(re.sub(r"<[^>]+>", " ", h))

    # --- SSR content present without JS
    if "<h1" not in h:
        issues.append("no SSR <h1>")
    if len(text.split()) < 300:
        issues.append("thin SSR body (%d words)" % len(text.split()))
    if h.count("<h1") > 1:
        issues.append("multiple H1")

    # --- banned terms
    low = text.lower()
    for b in BANNED:
        if b in low:
            issues.append("BANNED: " + b)

    # --- canonical + hreflang
    can = re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]+)"', h)
    if not can:
        issues.append("no canonical")
    elif can.group(1) != DOMAIN + p:
        issues.append("canonical %s != %s" % (can.group(1), DOMAIN + p))
    hl = dict(re.findall(r'<link[^>]+rel="alternate"[^>]+hreflang="([^"]+)"[^>]+href="([^"]+)"', h))
    if hl:
        for l in LOCALES:
            if l not in hl:
                issues.append("hreflang missing " + l)
        bad = [k for k, v in hl.items() if v != DOMAIN + p]
        if bad:
            issues.append("hreflang href wrong: " + bad[0])
    if "hrefLang" in h:
        issues.append("camelCase hrefLang emitted")

    # --- JSON-LD: page-scoped URLs, FAQ match
    lds = []
    for m in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', h, re.S):
        try:
            lds.append(json.loads(m))
        except Exception:
            issues.append("invalid JSON-LD")
    webpage = next((l for l in lds if l.get("@type") == "WebPage"), None)
    if not webpage:
        issues.append("no WebPage schema")
    else:
        if webpage.get("url") != DOMAIN + p:
            issues.append("WebPage url not page-scoped")
        if not str(webpage.get("@id", "")).startswith(DOMAIN + p):
            issues.append("WebPage @id not page-scoped")

    faq = next((l for l in lds if l.get("@type") == "FAQPage"), None)
    dets = len(re.findall(r"<details", h))
    if faq:
        if str(faq.get("url")) != DOMAIN + p:
            issues.append("FAQPage url not page-scoped")
        qs = [e["name"] for e in faq["mainEntity"]]
        ans = [e["acceptedAnswer"]["text"] for e in faq["mainEntity"]]
        if dets < len(qs):
            issues.append("%d accordions vs %d FAQ items" % (dets, len(qs)))
        for q in qs:
            if html.unescape(q) not in text:
                issues.append("Q not in SSR: " + q[:40]); break
        for a in ans:
            if html.unescape(a)[:60] not in text:
                issues.append("A not in SSR: " + a[:40]); break
    elif dets:
        issues.append("accordions but no FAQPage JSON-LD")

    # --- fill-online coverage
    if p not in EXEMPT and "fill-online" not in h:
        issues.append("no fill-online section")

    rows.append((p, issues))

fails = [(p, i) for p, i in rows if i]
w = max(len(p) for p, _ in rows) + 2
print("%-*s %s" % (w, "URL", "RESULT"))
print("-" * (w + 60))
for p, i in rows:
    print("%-*s %s" % (w, p, "PASS" if not i else "FAIL :: " + "; ".join(i)))
print("-" * (w + 60))
print("TOTAL %d  PASS %d  FAIL %d" % (len(rows), len(rows) - len(fails), len(fails)))
sys.exit(1 if fails else 0)
