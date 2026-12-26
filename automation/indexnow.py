"""Submit public sitemap URLs only after production deployment."""
import json
import urllib.request
import xml.etree.ElementTree as ET
from urllib.parse import urlparse
HOST = "grdlabs.in"
KEY = "8bce84523abed92e580349dd6a66e4376"
BASE = "https://" + HOST
with urllib.request.urlopen(BASE + "/" + KEY + ".txt", timeout=20) as r:
    if r.read().decode().strip() != KEY:
        raise SystemExit("Production key verification failed")
with urllib.request.urlopen(BASE + "/sitemap.xml", timeout=20) as r:
    root = ET.fromstring(r.read())
urls = list(dict.fromkeys(e.text for e in root.findall("{*}url/{*}loc") if e.text))
if not urls or len(urls) > 10000 or any(urlparse(u).netloc != HOST or urlparse(u).scheme != "https" or urlparse(u).path.startswith(("/admin", "/api/")) for u in urls):
    raise SystemExit("Unexpected sitemap URLs")
for url in urls:
    with urllib.request.urlopen(url, timeout=20) as r:
        if r.status != 200 or r.geturl() != url:
            raise SystemExit("Noncanonical or unavailable URL: " + url)
payload = json.dumps(dict(host=HOST,key=KEY,keyLocation=BASE+"/"+KEY+".txt",urlList=urls)).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=payload, headers={"Content-Type":"application/json; charset=utf-8"}, method="POST")
with urllib.request.urlopen(req, timeout=30) as r:
    print("IndexNow HTTP", r.status, "URLs:", len(urls))
