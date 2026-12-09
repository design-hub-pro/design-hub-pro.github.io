/* FairHire AI Bench prototype: shared tokens, sidebar, top bar, iframe sizing. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        serif: ['"IBM Plex Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: { 50: '#f2f4fb', 100: '#e1e6f5', 200: '#c3cceb', 300: '#97a6d8', 500: '#4a5fb3', 600: '#3a4c9a', 700: '#2e3d7d', 800: '#243063', 900: '#1a2348' },
        amber: { 50: '#fdf6e9', 100: '#fae8c4', 200: '#f3cf86', 500: '#d68a1c', 600: '#b26f12', 700: '#8a540e' },
        paper: '#f8f8f6',
      },
    },
  },
};

function fhInit() {
  var css = document.createElement('style');
  css.textContent =
    "body{font-family:'IBM Plex Sans',system-ui,sans-serif;color:#1f2433;-webkit-font-smoothing:antialiased}" +
    ".card{background:#fff;border:1px solid #e4e5ea;border-radius:8px;box-shadow:0 1px 2px rgba(20,26,50,.05)}" +
    ".pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;padding:2px 9px;border-radius:999px;white-space:nowrap}" +
    ".ok{background:#e3f1ea;color:#1d5c3f}.warn{background:#fae8c4;color:#8a540e}.bad{background:#fbe5e3;color:#9a2a1f}.mut{background:#f1f2f5;color:#4b5164}" +
    ".btn{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;padding:8px 14px;border-radius:6px;white-space:nowrap}" +
    ".btn-p{background:#2e3d7d;color:#fff}.btn-s{background:#fff;color:#1f2433;border:1px solid #cfd2db}" +
    ".lbl{font-size:11px;letter-spacing:.07em;text-transform:uppercase;color:#6b7083;font-weight:600}" +
    ".num{font-family:'IBM Plex Mono',monospace;font-feature-settings:'tnum'}" +
    "table.t th{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#6b7083;font-weight:600;text-align:left;padding:10px 14px;border-bottom:1px solid #e4e5ea;background:#fafafb}" +
    "table.t td{padding:11px 14px;border-bottom:1px solid #eef0f3;font-size:14px}" +
    ".ill{font-size:11px;color:#8a540e;background:#fdf6e9;border:1px solid #f3cf86;border-radius:4px;padding:1px 7px;font-weight:500}" +
    "mark{background:#fae8c4;color:inherit;padding:0 2px;border-radius:2px}mark.b{background:#e1e6f5}";
  document.head.appendChild(css);

  var NAV = [
    ['Benchmark', [
      ['board', 'fa-ranking-star', 'Leaderboard', 'leaderboard.html'],
      ['runs', 'fa-flask', 'Runs', 'run.html', '3'],
      ['model', 'fa-microscope', 'Model reports', 'model.html'],
      ['cf', 'fa-right-left', 'Counterfactual lab', 'counterfactual.html'],
      ['data', 'fa-database', 'Datasets', '#'],
    ]],
    ['Products', [
      ['seeker', 'fa-file-pen', 'Resume check', 'seeker.html'],
      ['screen', 'fa-user-check', 'Employer screening', 'screening.html', '24'],
    ]],
  ];

  var b = document.body, nav = document.getElementById('nav');
  if (nav) {
    nav.className = 'w-60 shrink-0 bg-white border-r border-slate-200 flex flex-col';
    nav.innerHTML =
      '<div class="h-16 px-5 flex items-center gap-2.5 border-b border-slate-200">' +
      '<div class="w-8 h-8 rounded-md bg-ink-700 text-white flex items-center justify-center"><i class="fas fa-scale-unbalanced-flip text-sm"></i></div>' +
      '<div class="leading-tight"><div class="font-serif text-[17px] font-semibold text-slate-900">FairHire AI</div><div class="text-[10.5px] text-slate-500 tracking-wide">BENCH · v0.4</div></div></div>' +
      NAV.map(function (g) {
        return '<div class="px-3 pt-5"><div class="mx-2 mb-2 lbl">' + g[0] + '</div>' +
          g[1].map(function (i) {
            var on = i[0] === b.dataset.active;
            return '<a href="' + i[3] + '" class="flex items-center gap-3 px-3 py-2 rounded-md text-sm mb-0.5 ' +
              (on ? 'bg-ink-50 text-ink-800 font-semibold' : 'text-slate-600 hover:bg-slate-50') + '">' +
              '<i class="fas ' + i[1] + ' w-4 text-center text-[13px] ' + (on ? 'text-ink-600' : 'text-slate-400') + '"></i><span class="flex-1">' + i[2] + '</span>' +
              (i[4] ? '<span class="text-xs text-slate-500 bg-slate-100 rounded-full px-1.5 num">' + i[4] + '</span>' : '') + '</a>';
          }).join('') + '</div>';
      }).join('') +
      '<div class="mx-4 mt-6 p-3 rounded-md bg-amber-50 border border-amber-200 text-xs text-slate-700 leading-relaxed">' +
      '<div class="font-semibold text-amber-700 mb-1"><i class="fas fa-circle-info mr-1.5"></i>Prototype data</div>' +
      'Every score on these screens is illustrative. No model has been benchmarked yet.</div>' +
      '<div class="mt-auto p-4 border-t border-slate-200 flex items-center gap-3">' +
      '<img src="https://randomuser.me/api/portraits/women/68.jpg" class="w-9 h-9 rounded-full object-cover">' +
      '<div class="min-w-0"><div class="text-sm font-medium text-slate-900 truncate">Dr. Priya Raman</div>' +
      '<div class="text-xs text-slate-500 truncate">Research lead · Lab workspace</div></div></div>';
  }

  var top = document.getElementById('top');
  if (top) {
    var crumbs = (b.dataset.crumbs || '').split('|');
    top.className = 'h-16 px-8 bg-white border-b border-slate-200 flex items-center gap-4';
    top.innerHTML =
      '<nav class="flex items-center gap-2 text-sm text-slate-500">' +
      crumbs.map(function (c, i) {
        return (i ? '<i class="fas fa-chevron-right text-[9px] text-slate-300"></i>' : '') +
          '<span class="' + (i === crumbs.length - 1 ? 'text-slate-900 font-medium' : '') + '">' + c + '</span>';
      }).join('') + '</nav>' +
      '<div class="ml-auto flex items-center gap-3">' +
      '<div class="flex items-center gap-2 w-64 px-3 py-1.5 rounded-md border border-slate-200 bg-paper text-sm text-slate-400">' +
      '<i class="fas fa-magnifying-glass text-xs"></i><span class="flex-1">Search runs, models, metrics</span><kbd class="text-[10px] border border-slate-300 rounded px-1 bg-white">/</kbd></div>' +
      '<button class="w-9 h-9 rounded-md border border-slate-200 text-slate-500"><i class="far fa-bell"></i></button></div>';
  }

  function post() {
    if (parent !== window) parent.postMessage({ fbScreen: location.pathname.split('/').pop(), h: document.documentElement.scrollHeight }, '*');
  }
  post(); addEventListener('load', function () { post(); setTimeout(post, 500); setTimeout(post, 1800); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fhInit); else fhInit();
