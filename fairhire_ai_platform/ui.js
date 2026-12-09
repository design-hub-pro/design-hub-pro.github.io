/* FairHire AI prototype: shared design tokens, sidebar and top bar. */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
      },
      colors: {
        pine: { 50: '#f0f6f4', 100: '#dbe9e4', 200: '#b9d4cb', 300: '#8fb9ac', 500: '#2f8570', 600: '#1f6f5c', 700: '#17584a', 800: '#134539', 900: '#0e332b' },
        clay: { 50: '#fbf3ea', 100: '#f6e3cd', 200: '#ecc79b', 500: '#c8792a', 600: '#a9611c', 700: '#874b15' },
        paper: '#faf8f4',
      },
      borderRadius: { card: '10px' },
      boxShadow: { card: '0 1px 2px rgba(16,35,31,.06), 0 0 0 1px rgba(16,35,31,.02)' },
    },
  },
};

(function () {
  var css = document.createElement('style');
  css.textContent =
    "body{font-family:Inter,system-ui,sans-serif;color:#292524;-webkit-font-smoothing:antialiased}" +
    ".card{background:#fff;border:1px solid #e7e5e4;border-radius:10px;box-shadow:0 1px 2px rgba(16,35,31,.06)}" +
    ".pill{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:500;padding:2px 9px;border-radius:999px;white-space:nowrap}" +
    ".pill-met{background:#dbe9e4;color:#134539}.pill-part{background:#f6e3cd;color:#874b15}.pill-miss{background:#f5f5f4;color:#57534e;border:1px solid #d6d3d1}" +
    ".pill-risk{background:#fde8e8;color:#9b1c1c}" +
    ".btn{display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:500;padding:8px 14px;border-radius:8px;white-space:nowrap}" +
    ".btn-p{background:#1f6f5c;color:#fff}.btn-s{background:#fff;color:#292524;border:1px solid #d6d3d1}" +
    ".lbl{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#78716c;font-weight:600}" +
    ".sc{display:inline-flex;width:34px;height:26px;align-items:center;justify-content:center;border-radius:6px;font-size:13px;font-weight:600}" +
    ".s5{background:#17584a;color:#fff}.s4{background:#2f8570;color:#fff}.s3{background:#b9d4cb;color:#0e332b}.s2{background:#f6e3cd;color:#874b15}.s1{background:#ecc79b;color:#5c3310}" +
    "mark{background:#f6e3cd;color:inherit;padding:1px 2px;border-radius:3px}mark.g{background:#dbe9e4}";
  document.head.appendChild(css);

  var NAV = {
    seeker: {
      label: 'Job seeker',
      items: [
        ['new', 'fa-arrow-up-from-bracket', 'New analysis', 'analyze.html'],
        ['report', 'fa-file-lines', 'My reports', 'report.html', '6'],
        ['compare', 'fa-code-compare', 'Model comparison', 'compare.html'],
        ['jobs', 'fa-bookmark', 'Saved jobs', '#'],
        ['privacy', 'fa-user-shield', 'Privacy and data', '#'],
      ],
      user: ['MO', 'Maya Okafor', 'Free plan · 1 of 3 analyses left'],
    },
    employer: {
      label: 'Hiring team',
      items: [
        ['roles', 'fa-briefcase', 'Roles', 'role.html', '4'],
        ['queue', 'fa-user-check', 'Review queue', 'candidate.html', '17'],
        ['audit', 'fa-scale-balanced', 'Fairness audit', 'audit.html'],
        ['criteria', 'fa-list-check', 'Criteria library', '#'],
        ['log', 'fa-clock-rotate-left', 'Decision log', '#'],
        ['settings', 'fa-gear', 'Consent and retention', '#'],
      ],
      user: ['DR', 'Dana Reyes', 'Kestrel Logistics · Team plan'],
    },
  };

  var b = document.body, mode = b.dataset.mode, nav = document.getElementById('nav');
  if (nav && NAV[mode]) {
    var n = NAV[mode];
    nav.className = 'w-60 shrink-0 bg-white border-r border-stone-200 flex flex-col';
    nav.innerHTML =
      '<div class="h-16 px-5 flex items-center gap-2.5 border-b border-stone-200">' +
      '<div class="w-8 h-8 rounded-lg bg-pine-700 text-white flex items-center justify-center"><i class="fas fa-scale-balanced text-sm"></i></div>' +
      '<span class="font-serif text-[19px] font-semibold text-stone-900">FairHire AI</span></div>' +
      '<div class="px-3 pt-5"><div class="mx-2 mb-2 flex items-center justify-between"><span class="lbl">' + n.label + '</span>' +
      '<i class="fas fa-right-left text-[11px] text-stone-400"></i></div>' +
      n.items.map(function (i) {
        var on = i[0] === b.dataset.active;
        return '<a href="' + i[3] + '" class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm mb-0.5 ' +
          (on ? 'bg-pine-50 text-pine-800 font-semibold' : 'text-stone-600 hover:bg-stone-50') + '">' +
          '<i class="fas ' + i[1] + ' w-4 text-center text-[13px] ' + (on ? 'text-pine-600' : 'text-stone-400') + '"></i><span class="flex-1">' + i[2] + '</span>' +
          (i[4] ? '<span class="text-xs text-stone-500 bg-stone-100 rounded-full px-1.5">' + i[4] + '</span>' : '') + '</a>';
      }).join('') + '</div>' +
      '<div class="mx-4 mt-6 p-3 rounded-lg bg-paper border border-stone-200 text-xs text-stone-600 leading-relaxed">' +
      '<div class="font-semibold text-stone-800 mb-1"><i class="fas fa-user-check text-pine-600 mr-1.5"></i>Decision support</div>' +
      'FairHire scores and explains. It never rejects or hires anyone. A person decides.</div>' +
      '<div class="mt-auto p-4 border-t border-stone-200 flex items-center gap-3">' +
      '<div class="w-9 h-9 rounded-full bg-pine-100 text-pine-800 text-xs font-semibold flex items-center justify-center">' + n.user[0] + '</div>' +
      '<div class="min-w-0"><div class="text-sm font-medium text-stone-900 truncate">' + n.user[1] + '</div>' +
      '<div class="text-xs text-stone-500 truncate">' + n.user[2] + '</div></div></div>';
  }

  var top = document.getElementById('top');
  if (top) {
    var crumbs = (b.dataset.crumbs || '').split('|');
    top.className = 'h-16 px-8 bg-white border-b border-stone-200 flex items-center gap-4';
    top.innerHTML =
      '<nav class="flex items-center gap-2 text-sm text-stone-500">' +
      crumbs.map(function (c, i) {
        return (i ? '<i class="fas fa-chevron-right text-[9px] text-stone-300"></i>' : '') +
          '<span class="' + (i === crumbs.length - 1 ? 'text-stone-900 font-medium' : '') + '">' + c + '</span>';
      }).join('') + '</nav>' +
      '<div class="ml-auto flex items-center gap-3">' +
      '<div class="flex items-center gap-2 w-64 px-3 py-1.5 rounded-lg border border-stone-200 bg-paper text-sm text-stone-400">' +
      '<i class="fas fa-magnifying-glass text-xs"></i><span class="flex-1">Search</span><kbd class="text-[10px] border border-stone-300 rounded px-1 bg-white">/</kbd></div>' +
      '<span class="pill bg-stone-100 text-stone-600">Sample data</span>' +
      '<button class="w-9 h-9 rounded-lg border border-stone-200 text-stone-500"><i class="far fa-bell"></i></button></div>';
  }

  function post() {
    if (parent !== window) {
      parent.postMessage({ fhScreen: location.pathname.split('/').pop(), h: document.documentElement.scrollHeight }, '*');
    }
  }
  addEventListener('load', function () { post(); setTimeout(post, 500); setTimeout(post, 1800); });
})();
