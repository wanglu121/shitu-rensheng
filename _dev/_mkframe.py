import io, subprocess, urllib.parse, os, re
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = r"C:\Users\31999\Documents\deepseek-harness\default-workspace\仕途人生"
base = "file:///C:/Users/31999/Documents/deepseek-harness/default-workspace/仕途人生/index.html?noname=1&seed=2026&entryok=1"
tpl = """<!doctype html><meta charset="utf-8">
<style>html,body{margin:0;background:#E9E3D3}iframe{width:__W__px;height:__H__px;border:0;display:block;margin:0 auto}</style>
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
}catch(e){document.getElementById('rep').textContent='ERR '+e.message;}},2500);};
</script>"""
for W in (320, 390):
    for tag, extra in [("民政", "&dept=" + urllib.parse.quote("民政局")), ("法院", "&dept=" + urllib.parse.quote("人民法院"))]:
        html = tpl.replace('__W__', str(W)).replace('__H__', '1500').replace('__URL__', base + extra)
        p = os.path.join(ROOT, '_dev', '_frame%d_%s.html' % (W, tag))
        io.open(p, 'w', encoding='utf-8').write(html)
        d = subprocess.run([EDGE, "--headless=new", "--disable-gpu", "--allow-file-access-from-files",
                            "--virtual-time-budget=9000", "--dump-dom", "file:///" + p.replace("\\", "/")],
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
        m = re.search(r'id="rep"[^>]*>(.*?)</pre>', d.stdout, re.S)
        body = m.group(1).strip() if m else 'NO'
        print(W, tag, body.replace(chr(10), ' | '))
