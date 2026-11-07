import io, subprocess, sys, os, urllib.parse
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = r"C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生"
SHOT = os.path.join(ROOT, '_shot')
BASE = "file:///C:/Users/31999/Documents/deepseek-harness/default-workspace/%E4%BB%95%E9%80%94%E4%BA%BA%E7%94%9F/index.html?noname=1&seed=2026&entryok=1"
tpl = """<!doctype html><meta charset="utf-8">
<style>html,body{margin:0;padding:0;background:#E9E3D3;width:100%}
iframe{width:100vw;height:__H__px;border:0;display:block}</style>
<iframe src="__URL__"></iframe>"""

tag = sys.argv[1]
query = sys.argv[2] if len(sys.argv) > 2 else ""
h = sys.argv[3] if len(sys.argv) > 3 else "1600"
if not os.path.isdir(SHOT):
    os.makedirs(SHOT)
p = os.path.join(ROOT, '_dev', '_frame_one.html')
io.open(p, 'w', encoding='utf-8').write(tpl.replace('__H__', h).replace('__URL__', BASE + query))
url = "file:///" + p.replace("\\", "/")
shot = os.path.join(SHOT, 'v10-%s.png' % tag)
subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
                "--force-device-scale-factor=1", "--window-size=560," + h,
                "--virtual-time-budget=9000", "--screenshot=" + shot, url],
               capture_output=True, text=True)
print('shot', shot, os.path.exists(shot))
