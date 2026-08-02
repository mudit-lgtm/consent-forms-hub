import re,json,urllib.request,html
base="http://localhost:8080"
xml=urllib.request.urlopen(base+"/sitemap.xml").read().decode()
urls=[u for u in re.findall(r"<loc>([^<]+)</loc>",xml)]
paths=[re.sub(r"^https?://[^/]+","",u) for u in urls]
bad=[]; ok=0; fill=0
for p in paths:
    try:
        h=urllib.request.urlopen(base+p).read().decode()
    except Exception as e:
        bad.append((p,f"HTTP {e}")); continue
    lds=[json.loads(m) for m in re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>',h,re.S)]
    faq=next((l for l in lds if l.get("@type")=="FAQPage"),None)
    dets=len(re.findall(r"<details",h))
    if "fill-online" in h: fill+=1
    if not faq:
        if dets: bad.append((p,"details but no FAQPage JSON-LD"))
        continue
    qs=[e["name"] for e in faq["mainEntity"]]
    ans=[e["acceptedAnswer"]["text"] for e in faq["mainEntity"]]
    text=re.sub(r"<[^>]+>","",h); text=html.unescape(text)
    miss=[q for q in qs if html.unescape(q) not in text]
    missa=[a for a in ans if html.unescape(a)[:60] not in text]
    if dets<len(qs): bad.append((p,f"{dets} details vs {len(qs)} FAQ items"))
    if miss: bad.append((p,f"question not in SSR HTML: {miss[0][:50]}"))
    if missa: bad.append((p,f"answer not in SSR HTML: {missa[0][:60]}"))
    if not miss and not missa: ok+=1
print(f"pages={len(paths)} faq_ok={ok} fill_online_pages={fill}")
print("ISSUES:" if bad else "no issues")
for b in bad: print(" -",b)
