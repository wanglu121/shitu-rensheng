import io, subprocess, urllib.parse, os, re
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = r"C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生"
SHOT = os.path.join(ROOT, '_shot')
base = "file:///C:/Users/31999/Documents/deepseek-harness/default-workspace/%E4%BB%95%E9%80%94%E4%BA%BA%E7%94%9F/index.html?noname=1&seed=2026&entryok=1"
# 截图壳铺满画布：iframe 用 100vw，不再固定 390 → 不再出现左右灰边
tpl = """<!doctype html><meta charset="utf-8">
<style>html,body{margin:0;padding:0;background:#E9E3D3;width:100%}
iframe{width:100vw;height:__H__px;border:0;display:block}</style>
<iframe id="f" src="__URL__"></iframe>
<pre id="rep" style="display:none">waiting</pre>
<script>
var f=document.getElementById('f');
f.onload=function(){setTimeout(function(){try{
 var d=f.contentDocument,w=d.documentElement.clientWidth,out=[],all=d.querySelectorAll('#app *');
 for(var i=0;i<all.length;i++){var el=all[i];if(el.closest('.rail'))continue;
  var r=el.getBoundingClientRect();
  if(r.width>0&&r.right>w+0.5)out.push(Math.round(r.right)+'px '+el.tagName.toLowerCase()+(el.className?'.'+String(el.className).split(' ').join('.'):'')+' w='+Math.round(r.width));
 }
 document.getElementById('rep').textContent='CW='+w+' SW='+d.documentElement.scrollWidth+' overflow='+out.length+String.fromCharCode(10)+out.slice(0,20).join(String.fromCharCode(10));
}catch(e){document.getElementById('rep').textContent='ERR '+e.message;}},2600);};
</script>"""

CASES = [("民政", "民政局"), ("法院", "人民法院"), ("审计", "审计局"), ("统计", "统计局")]
if not os.path.isdir(SHOT):
    os.makedirs(SHOT)

for tag, dept in CASES:
    extra = "&dept=" + urllib.parse.quote(dept)
    html = tpl.replace('__H__', '1500').replace('__URL__', base + extra)
    p = os.path.join(ROOT, '_dev', '_frame_%s.html' % tag)
    io.open(p, 'w', encoding='utf-8').write(html)
    url = "file:///" + p.replace("\\", "/")
    d = subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
                        "--force-device-scale-factor=1", "--window-size=560,1500",
                        "--virtual-time-budget=9000", "--dump-dom", url],
                       capture_output=True, text=True, encoding='utf-8', errors='replace')
    m = re.search(r'id="rep"[^>]*>(.*?)</pre>', d.stdout, re.S)
    body = m.group(1).strip() if m else 'NO'
    shot = os.path.join(SHOT, 'v10-%s.png' % tag)
    subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
                    "--force-device-scale-factor=1", "--window-size=560,1500",
                    "--virtual-time-budget=9000", "--screenshot=" + shot, url],
                   capture_output=True, text=True)
    print(tag, dept, body.replace(chr(10), ' | '), 'shot=' + ('ok' if os.path.exists(shot) else 'fail'))
