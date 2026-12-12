import { FEED_CSS } from './overlayCss'

/** Per-style starting points, copied from FEED_PRESETS.chat in the app (shared/feeds.ts). */
const CHAT_PRESETS: Record<string, Record<string, unknown>> = {
  classic: { style: 'classic', font: 'Roboto', fontSize: 22, nameColor: '#4aa8ff', textColor: '#ffffff', accentColor: '#8b5cf6', panelOpacity: 55, radius: 18, avatarRadius: 50 },
  nugget: { style: 'nugget', font: 'Syne', fontSize: 20, nameColor: '#c4b5fd', textColor: '#f2f4f8', accentColor: '#8b5cf6', panelOpacity: 85, radius: 0, avatarRadius: 0 },
  hud: { style: 'hud', font: 'JetBrains Mono', fontSize: 20, nameColor: '#2ee6d6', textColor: '#e6fbff', accentColor: '#2ee6d6', panelOpacity: 88, radius: 0, avatarRadius: 50, nameColors: 'role' },
  comic: { style: 'comic', font: 'Montserrat', fontSize: 20, nameColor: '#0ea5c6', textColor: '#111111', accentColor: '#111111', panelOpacity: 100, radius: 0, avatarRadius: 0, nameColors: 'role' },
  arcade: { style: 'arcade', font: 'Oswald', fontSize: 22, nameColor: '#22c3e6', textColor: '#2b2b2b', accentColor: '#111111', panelOpacity: 100, radius: 0, avatarRadius: 0, nameColors: 'role' },
  aura: { style: 'aura', font: 'Poppins', fontSize: 20, nameColor: '#22c3e6', textColor: '#26303a', accentColor: '#ffffff', panelOpacity: 92, radius: 0, avatarRadius: 50, nameColors: 'role' },
  cyberpunk: { style: 'cyberpunk', font: 'Poppins', fontSize: 20, nameColor: '#22c3e6', textColor: '#1e1e1e', accentColor: '#22c3e6', panelOpacity: 97, radius: 0, avatarRadius: 0, nameColors: 'role' },
  elegant: { style: 'elegant', font: 'Poppins', fontSize: 20, nameColor: '#22c3e6', textColor: '#262626', accentColor: '#ffffff', panelOpacity: 97, radius: 0, avatarRadius: 50, nameColors: 'role' },
  glass: { style: 'glass', font: 'Poppins', fontSize: 20, nameColor: '#22c3e6', textColor: '#1e1e1e', accentColor: '#ffffff', panelOpacity: 82, radius: 0, avatarRadius: 50, nameColors: 'role' },
  rebel: { style: 'rebel', font: 'Poppins', fontSize: 20, nameColor: '#ff2d48', textColor: '#ffffff', accentColor: '#e3001b', panelOpacity: 100, radius: 0, avatarRadius: 0, nameColors: 'random' },
  stardew: { style: 'stardew', font: 'Pixelify Sans', fontSize: 22, nameColor: '#e43b44', textColor: '#4a2410', accentColor: '#c4581a', panelOpacity: 100, radius: 0, avatarRadius: 0, nameColors: 'role' },
  rpg: { style: 'rpg', font: 'Poppins', fontSize: 20, nameColor: '#22c3e6', textColor: '#262626', accentColor: '#f3d27a', panelOpacity: 97, radius: 0, avatarRadius: 0, nameColors: 'role' },
}

const GIFT_PRESETS: Record<string, Record<string, unknown>> = {
  classic: { style: 'classic', font: 'Roboto', fontSize: 22, nameColor: '#ffc94a', textColor: '#ffffff', accentColor: '#e0399a', panelOpacity: 55 },
  nugget: { style: 'nugget', font: 'Syne', fontSize: 20, nameColor: '#f9a8d4', textColor: '#f2f4f8', accentColor: '#e0399a', panelOpacity: 85 },
}

/**
 * Builds the overlay page exactly as the app serves it, with the in-app preview's made-up activity inlined
 * (feedPages.ts `?preview=1` branch) and the SSE stream removed — so the gallery iframe shows what OBS shows.
 */
function feedOverlayHtml(kind: 'chat' | 'gifts', style: string): string {
  const preset = kind === 'chat' ? CHAT_PRESETS[style] : GIFT_PRESETS[style]
  const s = {
    ...preset,
    showAvatars: true,
    showBadges: true,
    showPlatform: false,
    nameColors: (preset.nameColors as string | undefined) ?? 'random',
    layout: 'stacked',
    animation: 'up',
    // Gallery cards are small: keep the last 4 (chat) / 3 (gifts) and let new arrivals push them out.
    fadeSeconds: 0,
    maxMessages: 4,
    maxItems: 3,
    showDiamonds: true,
  }
  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="dark">
<style>${FEED_CSS}</style>
</head>
<body class="${kind} ${style} anim-up">
<div id="stack"></div>
<script>
(function () {
  var KIND = '${kind}';
  var stack = document.getElementById('stack');
  var S = ${JSON.stringify(s)};
  var PALETTE = ['#16a085', '#2980b9', '#8e44ad', '#c0392b', '#d35400', '#27ae60', '#7f8c8d'];
  var ROLE_COLORS = [['anchor', '#f5b301'], ['moderator', '#ef4444'], ['subscriber', '#a855f7'], ['fan', '#ec4899'], ['friend', '#22c3e6'], ['follower', '#84cc16']];
  var GEM = '<svg viewBox="0 0 24 24"><path fill="#38d5ff" d="M6 3h12l4 6-10 12L2 9z"/><path fill="#9aeaff" d="M6 3l2.5 6H15.5L18 3z"/><path fill="#1ba8d4" d="M2 9h6.5L12 21zM22 9h-6.5L12 21z"/></svg>';
  var loadedFonts = {};
  var GOOGLE = { Roboto: 1, Poppins: 1, Montserrat: 1, Oswald: 1, Inter: 1, Syne: 1, 'JetBrains Mono': 1, 'Pixelify Sans': ':wght@400..700' };

  function loadFont(name) {
    if (!GOOGLE[name] || loadedFonts[name]) return;
    loadedFonts[name] = 1;
    var l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + name.replace(/ /g, '+') + (GOOGLE[name] === 1 ? ':wght@400;500;700;800' : GOOGLE[name]) + '&display=swap';
    document.head.appendChild(l);
  }
  function colorFor(id) {
    var h = 0;
    for (var i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return PALETTE[h % PALETTE.length];
  }
  function limit() { return KIND === 'chat' ? S.maxMessages : S.maxItems; }
  function applySettings(st) {
    S = st;
    var b = document.body;
    var basic = st.style === 'nugget' || st.style === 'classic';
    b.className = KIND + ' ' + st.style + ' anim-' + (st.animation || 'up') + (st.showAvatars ? '' : ' noavatars') + (KIND === 'chat' && basic && st.layout === 'compact' ? ' compact' : '');
    b.style.setProperty('--ar', (st.avatarRadius != null ? st.avatarRadius : st.style === 'classic' ? 50 : 0) + '%');
    b.style.setProperty('--r', !basic ? '0px' : st.radius != null ? st.radius + 'px' : st.style === 'classic' ? '1em' : '0px');
    b.style.setProperty('--font', '"' + st.font + '"');
    b.style.setProperty('--fs', st.fontSize + 'px');
    b.style.setProperty('--name', st.nameColor);
    b.style.setProperty('--text', st.textColor);
    b.style.setProperty('--accent', st.accentColor);
    b.style.setProperty('--op', String(st.panelOpacity / 100));
    b.style.setProperty('--px', Math.max(2, Math.round(st.fontSize / 8)) + 'px');
    loadFont(st.font);
    if (st.style === 'nugget' || st.style === 'hud') loadFont('JetBrains Mono');
    if (st.style === 'stardew') loadFont('Pixelify Sans');
    trim();
  }
  function live() {
    var n = 0;
    for (var i = 0; i < stack.children.length; i++) if (!stack.children[i]._gone) n++;
    return n;
  }
  function trim() {
    for (var i = 0; i < stack.children.length && live() > limit(); i++) removeEl(stack.children[i]);
  }
  function removeEl(el) {
    if (el._gone) return;
    el._gone = 1;
    el.classList.add('out');
    setTimeout(function () { el.remove(); }, 420);
  }
  function push(el) {
    var before = [];
    for (var i = 0; i < stack.children.length; i++) before.push([stack.children[i], stack.children[i].getBoundingClientRect().top]);
    stack.appendChild(el);
    before.forEach(function (p) {
      var dy = p[1] - p[0].getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5) p[0].animate([{ transform: 'translateY(' + dy + 'px)' }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    trim();
  }
  function avatar(e) {
    var name = e.nickname || e.username || '?';
    var a = document.createElement('div');
    a.style.background = colorFor(e.userId || name);
    a.textContent = name.charAt(0).toUpperCase();
    a.className = 'av';
    return a;
  }
  function tags(e) {
    var r = e.roles, out = [];
    if (!r || !S.showBadges) return out;
    if (r.moderator) out.push('Mod');
    if (r.subscriber) out.push('Sub');
    if (r.teamLevel > 0) out.push('Fan ' + r.teamLevel);
    return out;
  }
  function nameColorOf(key) {
    var h = 2166136261;
    for (var i = 0; i < key.length; i++) { h ^= key.charCodeAt(i); h = Math.imul(h, 16777619); }
    h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16;
    h = (h >>> 0) % 360;
    return 'hsl(' + h + ', 85%, 68%)';
  }
  function roleColor(r) {
    if (!r) return '';
    for (var i = 0; i < ROLE_COLORS.length; i++) {
      var k = ROLE_COLORS[i][0];
      if (k === 'fan' ? r.teamLevel > 0 : r[k]) return ROLE_COLORS[i][1];
    }
    return '';
  }
  function tint(c, a) {
    if (c.charAt(0) === '#') return 'rgba(' + parseInt(c.slice(1, 3), 16) + ',' + parseInt(c.slice(3, 5), 16) + ',' + parseInt(c.slice(5, 7), 16) + ',' + a + ')';
    return 'hsla(' + c.slice(4, -1) + ', ' + a + ')';
  }
  function colorOf(e) {
    if (S.nameColors === 'random') return nameColorOf(e.userId || e.username || e.nickname || '');
    if (S.nameColors === 'role') return roleColor(e.roles) || S.nameColor;
    return S.nameColor;
  }
  function addChat(e) {
    var el = document.createElement('div');
    el.className = 'item';
    var c = colorOf(e);
    el.style.setProperty('--c', c);
    el.style.setProperty('--c1', tint(c, .15));
    el.style.setProperty('--c2', tint(c, .45));
    var body = document.createElement('div');
    body.className = 'body';
    var who = document.createElement('div');
    who.className = 'who';
    tags(e).forEach(function (t) { var s = document.createElement('span'); s.className = 'tag'; s.textContent = t; who.appendChild(s); });
    who.appendChild(document.createTextNode(e.nickname || 'Unknown'));
    var msg = document.createElement('div');
    msg.className = 'msg';
    msg.textContent = e.comment || '';
    body.appendChild(who);
    body.appendChild(msg);
    var avw = document.createElement('span');
    avw.className = 'avw';
    avw.appendChild(avatar(e));
    el.appendChild(avw);
    el.appendChild(body);
    var end = (e.comment || '').trim().slice(-1);
    if (end === '?' || end === '!') el.setAttribute('data-mark', end);
    push(el);
  }
  function fillGift(el, e) {
    el.querySelector('.cnt').textContent = '×' + e.repeatCount;
    var d = el.querySelector('.dia span');
    if (d) d.textContent = Number(e.totalDiamonds).toLocaleString();
  }
  function addGift(e) {
    var el = document.createElement('div');
    el.className = 'item';
    var body = document.createElement('div');
    body.className = 'body';
    var who = document.createElement('div');
    who.className = 'who';
    who.textContent = e.nickname || 'Unknown';
    var msg = document.createElement('div');
    msg.className = 'msg';
    msg.appendChild(document.createTextNode('sent '));
    var gn = document.createElement('b');
    gn.textContent = e.giftName;
    msg.appendChild(gn);
    msg.appendChild(document.createTextNode(' '));
    var cnt = document.createElement('span');
    cnt.className = 'cnt';
    msg.appendChild(cnt);
    body.appendChild(who);
    body.appendChild(msg);
    var c = colorOf(e);
    el.style.setProperty('--c', c);
    el.style.setProperty('--c1', tint(c, .15));
    el.style.setProperty('--c2', tint(c, .45));
    el.appendChild(avatar(e));
    el.appendChild(body);
    if (S.showDiamonds) {
      var dia = document.createElement('div');
      dia.className = 'dia';
      dia.innerHTML = GEM + '<span></span>';
      el.appendChild(dia);
    }
    fillGift(el, e);
    push(el);
  }
  function handle(e) {
    if (KIND === 'chat' && e.type === 'chat') addChat(e);
    if (KIND === 'gifts' && e.type === 'gift') addGift(e);
  }

  // The in-app preview's made-up activity (feedPages.ts ?preview=1), replayed so the look matches OBS exactly.
  var NAMES = ['Angela', 'Ling', 'Balmond', 'Beatrix', 'Arief', 'Zilong'];
  var DEMO_ROLES = [{ friend: true, follower: true, teamLevel: 0 }, { moderator: true, teamLevel: 0 }, { follower: true, teamLevel: 0 }, { subscriber: true, teamLevel: 3 }, null, { teamLevel: 5 }];
  var LINES = ['hello from Jakarta!', 'love this stream!', 'first time here, hi', 'what game is this?', 'gg', 'keep going, you are great!', 'nice one!', 'that was close!'];
  var GIFTS = [['Rose', 1], ['Finger Heart', 5], ['Heart Me', 1], ['Lion', 29999], ['Galaxy', 1000]];
  var n = 0;
  var tick = function () {
    var who = NAMES[n % NAMES.length], id = 'demo' + (n % NAMES.length);
    if (KIND === 'chat') {
      handle({ type: 'chat', platform: 'tiktok', userId: id, nickname: who, comment: LINES[n % LINES.length], roles: DEMO_ROLES[n % NAMES.length] });
    } else {
      var g = GIFTS[n % GIFTS.length], base = { type: 'gift', userId: id, nickname: who, giftId: n % GIFTS.length, giftName: g[0], streaking: false };
      if (n % 3 === 1) {
        [1, 2, 3].forEach(function (c, i) { setTimeout(function () { handle(Object.assign({}, base, { repeatCount: c, totalDiamonds: g[1] * c, streaking: c < 3 })); }, i * 700); });
      } else handle(Object.assign({}, base, { repeatCount: 1, totalDiamonds: g[1] }));
    }
    n++;
  };
  applySettings(S);
  tick();
  setInterval(tick, KIND === 'chat' ? 2200 : 3600);
})();
</script>
</body>
</html>`
}

const htmlCache = new Map<string, string>()

/** Memoized overlay HTML per kind:style, so iframes keep a stable srcDoc across renders. */
export function feedOverlay(kind: 'chat' | 'gifts', style: string): string {
  const key = `${kind}:${style}`
  let html = htmlCache.get(key)
  if (!html) {
    html = feedOverlayHtml(kind, style)
    htmlCache.set(key, html)
  }
  return html
}