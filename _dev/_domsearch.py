import io, subprocess, sys, os, re
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = r"C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生"
BASE = "file:///C:/Users/31999/Documents/deepseek-harness/default-workspace/%E4%BB%95%E9%80%94%E4%BA%BA%E7%94%9F/index.html?seed=2026&entryok=1"

query = sys.argv[1] if len(sys.argv) > 1 else ""
pats = sys.argv[2:] if len(sys.argv) > 2 else ["evc-prog"]

url = BASE + query
r = subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
                    "--force-device-scale-factor=1", "--window-size=560,1600",
                    "--virtual-time-budget=15000", "--dump-dom", url],
                   capture_output=True)
dom = r.stdout.decode('utf-8', 'replace')
io.open(os.path.join(ROOT, '_dev', '_dom_proj.html'), 'w', encoding='utf-8').write(dom)
print('dom chars', len(dom))
for p in pats:
    n = len(re.findall(re.escape(p), dom))
    print('%-18s %d' % (p, n))
# 抽出含关键词的上下文，便于人看
for p in pats:
    m = re.search(re.escape(p) + r'.{0,160}', dom, re.S)
    if m:
        print('---', p, '---')
        print(re.sub(r'\s+', ' ', m.group(0)))
