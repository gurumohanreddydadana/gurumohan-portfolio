"""Validate source or built public directory before deployment."""
import json, sys, xml.etree.ElementTree as ET
from pathlib import Path
from html.parser import HTMLParser
root=Path(sys.argv[1] if len(sys.argv)>1 else ".")
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.canon=[]; self.desc=[]; self.ld=[]; self.in_ld=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="link" and a.get("rel")=="canonical": self.canon.append(a.get("href"))
        if tag=="meta" and a.get("name")=="description": self.desc.append(a.get("content"))
        if tag=="script" and a.get("type")=="application/ld+json": self.in_ld=True
    def handle_endtag(self, tag):
        if tag=="script": self.in_ld=False
    def handle_data(self, data):
        if self.in_ld: self.ld.append(json.loads(data))
urls=[e.text for e in ET.parse(root/"sitemap.xml").getroot().findall("{*}url/{*}loc")]
errors=[]
for url in urls:
    if not url.startswith("https://grdlabs.in/"): errors.append("Unexpected URL "+url); continue
    slug=url.removeprefix("https://grdlabs.in/")
    path=root/((slug or "index")+".html")
    if not path.is_file(): errors.append("Missing "+str(path)); continue
    p=Page(); p.feed(path.read_text())
    if p.canon != [url]: errors.append("Canonical mismatch "+str(path))
    if not any(p.desc): errors.append("Missing description "+str(path))
if len(urls)!=len(set(urls)): errors.append("Duplicate sitemap URL")
for error in errors: print(error)
print(f"Checked {len(urls)} URLs; {len(errors)} issues")
sys.exit(bool(errors))
