/* MathBloom prototype: shared tokens, iOS status bar and tab bar. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Lexend', 'system-ui', 'sans-serif'] },
      colors: {
        cream: '#FBF6EE', ink: '#1F2A44', mute: '#6B7591',
        blue: { 50: '#EEF2FF', 100: '#DCE4FF', 400: '#6C8BFF', 500: '#3B5BDB', 600: '#2F49B5', 700: '#243A91' },
        sun: { 100: '#FFF0CC', 400: '#FFC94D', 500: '#FFB627', 600: '#E89A00' },
        coral: { 100: '#FFE3DB', 500: '#FF7A59' },
        mint: { 100: '#D7F5EE', 500: '#2EC4A6', 600: '#1FA389' },
        lilac: { 100: '#E9E5FF', 500: '#8B7CF6' },
      },
      borderRadius: { '4xl': '28px' },
      boxShadow: { soft: '0 8px 24px rgba(31,42,68,.08)', pop: '0 10px 24px rgba(59,91,219,.35)' },
    },
  },
};

(function () {
  var f = document.createElement('link');
  f.rel = 'stylesheet';
  f.href = 'https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700&display=swap';
  document.head.appendChild(f);

  var css = document.createElement('style');
  css.textContent =
    '*{box-sizing:border-box}*::-webkit-scrollbar{display:none}*{scrollbar-width:none}' +
    'html,body{margin:0;width:100%;height:100%;font-family:Lexend,system-ui,sans-serif;color:#1F2A44;-webkit-font-smoothing:antialiased;letter-spacing:.01em}' +
    '.screen{position:relative;width:100%;height:100%;overflow:hidden;background:#FBF6EE}' +
    '.content{position:absolute;top:59px;left:0;right:0;bottom:0;overflow-y:auto;padding:0 28px 108px}' +
    '.content.full{padding-bottom:28px}' +
    '.sb{position:absolute;top:0;left:0;right:0;height:59px;padding:0 28px;display:flex;align-items:center;justify-content:space-between;font-weight:600;font-size:16px;z-index:30}' +
    '.sb .isl{position:absolute;left:50%;top:11px;transform:translateX(-50%);width:124px;height:36px;border-radius:20px;background:#000}' +
    '.tb{position:absolute;left:0;right:0;bottom:0;height:92px;padding:10px 22px 26px;background:rgba(255,255,255,.94);backdrop-filter:blur(14px);border-top:1px solid #EFE7DA;display:flex;align-items:center;justify-content:space-between;z-index:30}' +
    '.tb a{width:60px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:500;color:#9AA3B8;text-decoration:none}' +
    '.tb a i{font-size:21px}.tb a.on{color:#3B5BDB}' +
    '.tb .fab{width:62px;height:62px;border-radius:22px;margin-top:-30px;background:linear-gradient(135deg,#6C8BFF,#3B5BDB);color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 10px 24px rgba(59,91,219,.4)}' +
    '.home-ind{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);width:140px;height:5px;border-radius:3px;background:#1F2A44;z-index:40}';
  document.head.appendChild(css);

  var b = document.body, scr = document.querySelector('.screen');
  var light = b.dataset.status === 'light';
  var sb = document.createElement('div');
  sb.className = 'sb';
  sb.style.color = light ? '#fff' : '#1F2A44';
  sb.innerHTML = '<span>9:41</span><span class="isl"></span><span style="display:flex;gap:7px;align-items:center;font-size:15px">' +
    '<i class="fas fa-signal"></i><i class="fas fa-wifi"></i><i class="fas fa-battery-three-quarters" style="font-size:21px"></i></span>';
  scr.appendChild(sb);

  var tab = b.dataset.tab;
  if (tab && tab !== 'none') {
    var T = [['home', 'fa-house', 'Home', 'home.html'], ['learn', 'fa-shapes', 'Learn', 'lessons.html'], ['scan'],
      ['progress', 'fa-chart-simple', 'Progress', 'progress.html'], ['me', 'fa-sliders', 'Comfort', 'settings.html']];
    var tb = document.createElement('div');
    tb.className = 'tb';
    tb.innerHTML = T.map(function (t) {
      if (t[0] === 'scan') return '<a href="scan.html" style="width:62px"><span class="fab"><i class="fas fa-camera" style="font-size:24px"></i></span></a>';
      return '<a href="' + t[3] + '" class="' + (t[0] === tab ? 'on' : '') + '"><i class="fas ' + t[1] + '"></i>' + t[2] + '</a>';
    }).join('');
    scr.appendChild(tb);
  }
  var hi = document.createElement('div');
  hi.className = 'home-ind';
  if (light) hi.style.background = '#fff';
  scr.appendChild(hi);
})();
