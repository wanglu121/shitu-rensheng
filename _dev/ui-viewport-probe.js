'use strict';
/* ============================================================================
 * _dev/ui-viewport-probe.js —— 浏览器视口探针（独立，不复用仓库其他 UI 夹具）
 * ----------------------------------------------------------------------------
 * 用 Playwright + 真实 index.html，在两个视口下检查「玩家真正看到的东西」：
 *   · 页面无 JS 报错
 *   · 无横向溢出（内容被挤出屏幕）
 *   · 主界面渲染完整
 *   · 没有文字被自身 overflow 裁剪（项目规约：内容零截断）
 *   · **滚到底时底部内容不被固定操作栏遮挡**（窄屏常见遮挡缺陷）
 *   · 主操作按钮（button.btn.primary / md-filled-button.btn.primary / md-filled-tonal-button.btn.tonal）存在且可点、点击后界面有响应
 *   · 事件页事件卡（.evc）：标题与摘要非空、无占位符残留，点开有四档选项
 * 并出截图供人工看。
 *
 * 用法：node _dev/ui-viewport-probe.js
 * 依赖：playwright（未安装则跳过，不算失败；仓库无 package.json 约定，不把它变成依赖）
 * ========================================================================== */

const fs = require('fs');
const http = require('http');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SHOT_DIR = path.join(ROOT, '_shot');
const NL = String.fromCharCode(10);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav',
  '.md': 'text/markdown; charset=utf-8'
};
const VIEWPORTS = [
  { key: 'mobile-375', w: 375, h: 812, dsf: 2 },
  { key: 'desktop-1280', w: 1280, h: 900, dsf: 1 }
];

let playwright = null;
try { playwright = require('playwright'); }
catch (e) {
  console.log('SKIP：未安装 playwright，无法做浏览器视口验证');
  console.log('      安装：npm i -g playwright && npx playwright install chromium');
  process.exit(0);
}

function serve(root) {
  return new Promise(resolve => {
    const srv = http.createServer((req, res) => {
      let p = decodeURIComponent(req.url.split('?')[0]);
      if (p === '/') p = '/index.html';
      const file = path.join(root, p);
      if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404); res.end('not found'); return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });
    srv.listen(0, '127.0.0.1', () => resolve({ srv: srv, port: srv.address().port }));
  });
}

const results = [];
function check(name, ok, info) { results.push({ name: name, ok: !!ok, info: info || '' }); }

/* 页内测量：可见叶子文本、底部固定覆盖层、自身裁剪 */
const MEASURE = function () {
  const vw = window.innerWidth, vh = window.innerHeight;
  const leaf = [], clipped = [];
  const els = document.querySelectorAll('#app *');
  for (let i = 0; i < els.length; i++) {
    const el = els[i];
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    if (el.children.length > 0) continue;
    const txt = (el.textContent || '').trim();
    if (!txt) continue;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) continue;
    leaf.push({ txt: txt.slice(0, 28), cls: el.className || '', top: r.top, bottom: r.bottom, left: r.left, right: r.right });
    if (el.scrollHeight > el.clientHeight + 2 && cs.overflowY === 'hidden')
      clipped.push(txt.slice(0, 24) + '（' + (el.className || '') + '）');
    if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX === 'hidden')
      clipped.push('[横向裁剪]' + txt.slice(0, 24) + '（' + (el.className || '') + '）');
  }
  /* 底部固定覆盖层：只算「贴在屏幕底部」的固定元素（主操作钮 + 底部页签栏） */
  let overlayTop = Infinity, overlayCount = 0;
  const all = document.querySelectorAll('body *');
  for (let i = 0; i < all.length; i++) {
    const el = all[i];
    if (getComputedStyle(el).position !== 'fixed') continue;
    const r = el.getBoundingClientRect();
    if (r.height < 20 || r.width < 60) continue;
    if (r.top < 0 || r.bottom < vh - 150) continue;
    overlayCount++;
    if (r.top < overlayTop) overlayTop = r.top;
  }
  return {
    leaf: leaf, clipped: clipped.slice(0, 10),
    overlayTop: overlayTop, overlayCount: overlayCount,
    vw: vw, vh: vh,
    sw: document.documentElement.scrollWidth,
    bodySw: document.body.scrollWidth,
    textLen: (document.body.innerText || '').length
  };
};

/* 找到真正在滚的容器（主内容列 overflow-y:auto），滚到底 */
const SCROLL_TO_BOTTOM = function () {
  let best = null;
  document.querySelectorAll('body *').forEach(function (el) {
    const cs = getComputedStyle(el);
    if (cs.overflowY !== 'auto' && cs.overflowY !== 'scroll') return;
    if (el.scrollHeight <= el.clientHeight + 4) return;
    if (!best || el.scrollHeight > best.scrollHeight) best = el;
  });
  if (best) { best.scrollTop = best.scrollHeight; return { found: true, cls: best.className || '' }; }
  window.scrollTo(0, (document.scrollingElement || document.body).scrollHeight);
  return { found: false, cls: '(window)' };
};

(async function main() {
  const { srv, port } = await serve(ROOT);
  const base = 'http://127.0.0.1:' + port + '/index.html?new=1&seed=2026&noname=1&entryok=1';
  let browser = null;
  try {
    browser = await playwright.chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
    for (const vp of VIEWPORTS) {
      const ctx = await browser.newContext({
        viewport: { width: vp.w, height: vp.h }, deviceScaleFactor: vp.dsf,
        isMobile: vp.w < 500, hasTouch: vp.w < 500
      });
      const page = await ctx.newPage();
      const errs = [];
      page.on('pageerror', e => errs.push('pageerror: ' + e.message));
      page.on('console', msg => { if (msg.type() === 'error') errs.push('console: ' + msg.text()); });

      await page.goto(base, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => {
        const a = document.getElementById('app');
        return a && a.children.length > 0;
      }, { timeout: 30000 }).catch(() => {});
      await page.waitForTimeout(1200);

      check(vp.key + '：页面无 JS 报错', errs.length === 0, errs.slice(0, 3).join(' | '));

      const m = await page.evaluate(MEASURE);
      check(vp.key + '：无横向溢出', m.sw <= m.vw + 1 && m.bodySw <= m.vw + 1,
        'scrollWidth=' + m.sw + ' body=' + m.bodySw + ' innerWidth=' + m.vw);
      check(vp.key + '：主界面已渲染', m.textLen > 80, '可见文字 ' + m.textLen + ' 字');
      check(vp.key + '：文字未被自身裁剪', m.clipped.length === 0, m.clipped.join(' | '));

      /* 滚到底：底部内容不得被固定操作栏压住 */
      const sc = await page.evaluate(SCROLL_TO_BOTTOM);
      await page.waitForTimeout(700);
      const bot = await page.evaluate(MEASURE);
      const hidden = bot.overlayCount
        ? bot.leaf.filter(l => l.bottom > bot.overlayTop + 2 && l.top < bot.vh)
        : [];
      check(vp.key + '：滚到底时内容不被固定底栏遮挡', hidden.length === 0,
        hidden.length
          ? ('被遮挡 ' + hidden.length + ' 处：' + hidden.slice(0, 4).map(x => x.txt).join(' / '))
          : ('覆盖层 ' + bot.overlayCount + ' 个（顶边 y=' + (bot.overlayTop === Infinity ? '无' : Math.round(bot.overlayTop)) + '），滚动容器 ' + sc.cls));

      /* 主操作按钮 */
      const act = await page.evaluate(() => {
        /* 桌面与窄屏各有一个主操作钮，只取当前视口里可见的那个 */
        const b = Array.prototype.slice.call(document.querySelectorAll('button.btn.primary, md-filled-button.btn.primary, md-filled-tonal-button.btn.tonal'))
          .find(el => { const r = el.getBoundingClientRect(); return r.width > 20 && r.height > 10; });
        if (!b) return null;
        const r = b.getBoundingClientRect();
        b.setAttribute('data-probe-action', '1');
        return { text: (b.textContent || '').trim().slice(0, 20), w: Math.round(r.width), h: Math.round(r.height) };
      });
      check(vp.key + '：主操作按钮存在', !!act, act ? ('「' + act.text + '」' + act.w + '×' + act.h) : '没有主操作按钮（button.btn.primary / md-filled-button.btn.primary / md-filled-tonal-button.btn.tonal）');

      if (act) {
        try {
          await page.locator('[data-probe-action="1"]').click({ timeout: 6000 });
          await page.waitForTimeout(1200);
          const after = await page.evaluate(() => ({
            len: (document.body.innerText || '').length,
            sheet: document.querySelectorAll('.st-x,.sheet,[class*=sheet]').length,
            cards: document.querySelectorAll('.evc').length
          }));
          check(vp.key + '：点主操作后界面有响应', after.sheet > 0 || after.cards > 0 || after.len !== m.textLen,
            '文字 ' + m.textLen + '→' + after.len + '，浮层 ' + after.sheet + '，事件卡 ' + after.cards);
        } catch (e) {
          check(vp.key + '：点主操作后界面有响应', false, '点击异常：' + String(e.message).slice(0, 70));
        }
        await page.keyboard.press('Escape').catch(() => {});
        await page.waitForTimeout(400);
      }

      /* 事件页：事件卡质量 */
      const ev = await page.evaluate(() => {
        /* 官方 md-navigation-tab 的 label 是属性/属性值，不在 light DOM 文本里，
         * 所以先取 label 再退回 textContent（2026-12-13 修）。 */
        const tab = Array.prototype.slice.call(document.querySelectorAll('button,.btn,[role=button],div,span,md-navigation-tab'))
          .find(e => {
            const t = (e.label || (e.getAttribute && e.getAttribute('label')) || (e.textContent || '')).trim();
            return t.indexOf('事件') === 0 && e.getBoundingClientRect().height > 0;
          });
        if (!tab) return { ok: false, why: '没有事件页签' };
        tab.click();
        return { ok: true };
      });
      await page.waitForTimeout(1300);
      const cards = await page.evaluate(() => {
        const out = { n: 0, noTitle: 0, noSum: 0, ph: 0, ex: [] };
        document.querySelectorAll('.evc').forEach(el => {
          out.n++;
          const t = (el.querySelector('.evc-title') || {}).textContent || '';
          const s = (el.querySelector('.evc-sum') || {}).textContent || '';
          if (!t.trim()) out.noTitle++;
          if (!s.trim()) out.noSum++;
          const ph = ((t + s).match(/\{[a-zA-Z_][a-zA-Z0-9_]*\}/g));
          if (ph) { out.ph++; if (out.ex.length < 3) out.ex.push(ph.slice(0, 2).join(',')); }
        });
        return out;
      });
      check(vp.key + '：事件页事件卡标题摘要完整、无占位符',
        ev.ok && cards.n > 0 && cards.noTitle === 0 && cards.noSum === 0 && cards.ph === 0,
        ev.ok ? ('卡 ' + cards.n + ' 张，缺标题 ' + cards.noTitle + '，缺摘要 ' + cards.noSum + '，占位符 ' + cards.ph + (cards.ex.length ? '：' + cards.ex.join(' | ') : '')) : ev.why);

      /* 点开第一张事件卡：详情浮层应有四档选项 */
      let optInfo = '未点开';
      try {
        const c = page.locator('.evc').first();
        if (await c.count()) {
          await c.click({ timeout: 5000 });
          await page.waitForTimeout(900);
          const o = await page.evaluate(() => {
            const sheet = document.querySelector('.st-x,.sheet,[class*=sheet]');
            const box = sheet ? sheet.querySelector('.ev-detail-opts') : null;
            let opts = 0;
            if (box) {
              Array.prototype.forEach.call(box.children, el => { if ((el.textContent || '').trim()) opts++; });
            } else if (sheet) {
              sheet.querySelectorAll('button').forEach(el => { if ((el.textContent || '').trim()) opts++; });
            }
            return { opts: opts, has: !!sheet, box: !!box };
          });
          optInfo = '浮层 ' + (o.has ? '有' : '无') + '，选项容器 ' + (o.box ? '有' : '无') + '，选项 ' + o.opts + ' 个';
          check(vp.key + '：事件详情四档选项', o.has && o.opts === 4, optInfo);
        } else {
          check(vp.key + '：事件详情四档选项', false, '没有事件卡');
        }
      } catch (e) {
        check(vp.key + '：事件详情四档选项', false, '点击异常：' + String(e.message).slice(0, 60));
      }

      fs.mkdirSync(SHOT_DIR, { recursive: true });
      const shot = path.join(SHOT_DIR, 'ui-viewport-' + vp.key + '.png');
      await page.screenshot({ path: shot, fullPage: false });
      console.log('  截图：' + shot);
      const shotEv = path.join(SHOT_DIR, 'ui-events-' + vp.key + '.png');
      await page.screenshot({ path: shotEv, fullPage: false });
      console.log('  截图：' + shotEv);
      await ctx.close();
    }
  } catch (e) {
    check('浏览器驱动', false, (e && e.message) || String(e));
  } finally {
    if (browser) await browser.close().catch(() => {});
    srv.close();
  }

  let failed = 0;
  results.forEach(r => {
    if (!r.ok) failed++;
    console.log((r.ok ? '  PASS  ' : '  FAIL  ') + r.name + (r.info ? '  :: ' + r.info : ''));
  });
  console.log(NL + (results.length - failed) + '/' + results.length + ' 通过');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e && e.stack || e); process.exit(1); });
