/* NextTee prototype: shared tokens, iOS status bar, tab bar. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: {
        paper: '#F5F3EC', ink: '#0E2A20', mute: '#6B7A72', line: '#E6E2D6',
        green: { 50: '#E9F6EF', 100: '#D3EEDF', 400: '#2FA36B', 500: '#13804F', 600: '#0E6A41', 700: '#0B4D33', 900: '#082E20' },
        sun: { 100: '#FFF1D1', 400: '#FFC34D', 500: '#FFB020', 600: '#E39400' },
        sky: { 100: '#E1ECFF', 500: '#3A86FF' },
        coral: { 100: '#FFE4DD', 500: '#FF6B4A' },
        plum: { 100: '#EFE6FF', 500: '#8A5CF6' },
      },
      borderRadius: { '4xl': '28px' },
      boxShadow: { soft: '0 8px 24px rgba(14,42,32,.08)', pop: '0 12px 26px rgba(19,128,79,.35)' },
    },
  },
};

(function () {
  var f = document.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap';
  document.head.appendChild(f);

  var css = document.createElement('style');
  css.textContent =
    '*{box-sizing:border-box}*::-webkit-scrollbar{display:none}*{scrollbar-width:none}' +
    'html,body{margin:0;width:100%;height:100%;font-family:"Plus Jakarta Sans",system-ui,sans-serif;color:#0E2A20;-webkit-font-smoothing:antialiased}' +
    'a{color:inherit;text-decoration:none}' +
    '.screen{position:relative;width:100%;height:100%;overflow:hidden;background:#F5F3EC}' +
    '.content{position:absolute;top:59px;left:0;right:0;bottom:0;overflow-y:auto;padding:0 28px 112px}' +
    '.content.full{padding-bottom:28px}.content.edge{top:0}' +
    '.sb{position:absolute;top:0;left:0;right:0;height:59px;padding:0 28px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:16px;z-index:30}' +
    '.sb .isl{position:absolute;left:50%;top:11px;transform:translateX(-50%);width:124px;height:36px;border-radius:20px;background:#000}' +
    '.tb{position:absolute;left:0;right:0;bottom:0;height:92px;padding:10px 22px 26px;background:rgba(255,255,255,.95);backdrop-filter:blur(14px);border-top:1px solid #E6E2D6;display:flex;align-items:center;justify-content:space-between;z-index:30}' +
    '.tb a{width:60px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#9AA59F}' +
    '.tb a i{font-size:20px}.tb a.on{color:#13804F}' +
    '.tb .fab{width:62px;height:62px;border-radius:22px;margin-top:-30px;background:linear-gradient(135deg,#2FA36B,#0B4D33);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 12px 26px rgba(19,128,79,.4)}' +
    '.home-ind{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:140px;height:5px;border-radius:3px;background:#0E2A20;z-index:40}';
  document.head.appendChild(css);

  var b = document.body, scr = document.querySelector('.screen');
  var light = b.dataset.status === 'light';
  var sb = document.createElement('div');
  sb.className = 'sb';
  sb.style.color = light ? '#fff' : '#0E2A20';
  sb.innerHTML = '<span>9:41</span><span class="isl"></span><span style="display:flex;gap:7px;align-items:center;font-size:15px">' +
    '<i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters" style="font-size:21px"></i></span>';
  scr.appendChild(sb);

  var tab = b.dataset.tab;
  if (tab && tab !== 'none') {
    var T = [['shop', 'fa-store', 'Shop', 'home.html'], ['swap', 'fa-right-left', 'Swap', 'exchange.html'], ['sell'],
      ['learn', 'fa-graduation-cap', 'Learn', 'learn.html'], ['impact', 'fa-leaf', 'Impact', 'impact.html']];
    var tb = document.createElement('div');
    tb.className = 'tb';
    tb.innerHTML = T.map(function (t) {
      if (t[0] === 'sell') return '<a href="sell.html" style="width:62px"><span class="fab"><i class="fas fa-plus"></i></span></a>';
      return '<a href="' + t[3] + '" class="' + (t[0] === tab ? 'on' : '') + '"><i class="fas ' + t[1] + '"></i>' + t[2] + '</a>';
    }).join('');
    scr.appendChild(tb);
  }
  var hi = document.createElement('div');
  hi.className = 'home-ind';
  if (light) hi.style.background = '#fff';
  scr.appendChild(hi);
})();
