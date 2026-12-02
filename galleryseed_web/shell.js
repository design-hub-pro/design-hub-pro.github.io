// Shared visual system + app shell for GallerySeed screens
tailwind.config = {
  theme: {
    extend: {
      colors: {
        seed: { 50: '#EEF6F1', 100: '#D9EBE0', 200: '#B3D6C2', 500: '#2E8560', 600: '#1F6B4A', 700: '#17543A', 900: '#0E3324' },
        clay: { 50: '#FDF3EA', 100: '#FAE3CD', 400: '#E9965A', 500: '#DD7A3C', 600: '#C2622A' },
        paper: '#FAF7F2',
        ink: '#1E2421',
        line: '#E7E1D6'
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      boxShadow: { card: '0 1px 2px rgba(30,36,33,.05), 0 4px 14px rgba(30,36,33,.05)' }
    }
  }
};

function gsShell(opts) {
  var nav = [
    ['exhibitions', 'fa-border-all', 'Exhibitions', 'dashboard.html', ''],
    ['artists', 'fa-user-group', 'Artists', '#', '86'],
    ['markers', 'fa-chess-board', 'Size markers', '#', ''],
    ['visits', 'fa-chart-simple', 'Visits', '#', ''],
    ['settings', 'fa-gear', 'Settings', '#', '']
  ];
  var side = '<aside class="w-[232px] shrink-0 bg-white border-r border-line flex flex-col">' +
    '<div class="h-16 flex items-center gap-2.5 px-5 border-b border-line">' +
    '<div class="w-8 h-8 rounded-lg bg-seed-600 flex items-center justify-center"><i class="fas fa-seedling text-white text-sm"></i></div>' +
    '<span class="font-serif text-[19px] font-semibold text-ink">GallerySeed</span></div>' +
    '<div class="px-3 pt-4"><div class="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-line bg-paper">' +
    '<div class="w-7 h-7 rounded-md bg-clay-100 text-clay-600 flex items-center justify-center text-xs font-semibold">WC</div>' +
    '<div class="leading-tight min-w-0"><div class="text-[13px] font-medium text-ink truncate">Willow Creek Elementary</div><div class="text-[11px] text-stone-500">Art Room 14</div></div>' +
    '<i class="fas fa-chevron-down text-[10px] text-stone-400 ml-auto"></i></div></div>' +
    '<nav class="px-3 pt-4 space-y-0.5 text-[13.5px]">';
  nav.forEach(function (n) {
    var on = n[0] === opts.active;
    side += '<a href="' + n[3] + '" class="flex items-center gap-3 px-3 py-2 rounded-lg ' +
      (on ? 'bg-seed-50 text-seed-700 font-medium' : 'text-stone-600 hover:bg-stone-50') + '">' +
      '<i class="fas ' + n[1] + ' w-4 text-center text-[13px] ' + (on ? 'text-seed-600' : 'text-stone-400') + '"></i>' + n[2] +
      (n[4] ? '<span class="ml-auto text-[11px] text-stone-400">' + n[4] + '</span>' : '') + '</a>';
  });
  side += '</nav>' +
    '<div class="px-6 pt-6 text-[11px] uppercase tracking-wider text-stone-400 font-medium">Classes</div>' +
    '<div class="px-3 pt-2 space-y-0.5 text-[13.5px] text-stone-600">' +
    '<div class="flex items-center gap-3 px-3 py-1.5"><span class="w-2 h-2 rounded-full bg-clay-400"></span>Grade 3 · Room 14<span class="ml-auto text-[11px] text-stone-400">24</span></div>' +
    '<div class="flex items-center gap-3 px-3 py-1.5"><span class="w-2 h-2 rounded-full bg-seed-500"></span>Grade 4 · Room 14<span class="ml-auto text-[11px] text-stone-400">27</span></div>' +
    '<div class="flex items-center gap-3 px-3 py-1.5"><span class="w-2 h-2 rounded-full bg-sky-500"></span>Grade 5 · Room 9<span class="ml-auto text-[11px] text-stone-400">22</span></div>' +
    '<div class="flex items-center gap-3 px-3 py-1.5"><span class="w-2 h-2 rounded-full bg-stone-300"></span>After-school club<span class="ml-auto text-[11px] text-stone-400">13</span></div></div>' +
    '<div class="mt-auto p-3"><div class="rounded-xl bg-paper border border-line p-3.5">' +
    '<div class="flex justify-between text-[12px] text-stone-600"><span>Artwork storage</span><span class="text-ink font-medium">212 of 500</span></div>' +
    '<div class="h-1.5 bg-line rounded-full mt-2"><div class="h-1.5 bg-seed-500 rounded-full" style="width:42%"></div></div>' +
    '<div class="text-[11px] text-stone-500 mt-2">Free for one school. No student accounts.</div></div>' +
    '<div class="flex items-center gap-2.5 px-2 pt-3 pb-1"><img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop" class="w-8 h-8 rounded-full object-cover">' +
    '<div class="leading-tight"><div class="text-[13px] font-medium text-ink">Elena Marquez</div><div class="text-[11px] text-stone-500">Art teacher</div></div>' +
    '<i class="fas fa-ellipsis text-stone-400 ml-auto text-xs"></i></div></div></aside>';

  var top = '';
  if (opts.step) {
    var steps = [['Upload', 'upload.html', '24 photos'], ['Review', 'review.html', '3 to check'], ['Arrange', 'arrange.html', '4 rooms'], ['Publish', 'share.html', 'Tour link']];
    top = '<header class="h-16 shrink-0 bg-white border-b border-line flex items-center px-7 gap-6 whitespace-nowrap">' +
      '<div class="shrink-0"><div class="text-[11.5px] text-stone-500"><a href="dashboard.html" class="hover:text-ink">Exhibitions</a><i class="fas fa-chevron-right text-[8px] mx-1.5 text-stone-300"></i>Grade 3 · Room 14</div>' +
      '<div class="font-serif text-[18px] font-semibold text-ink leading-tight truncate">Things That Grow</div></div>' +
      '<div class="flex items-center mx-auto">';
    steps.forEach(function (s, i) {
      var n = i + 1, st = n < opts.step ? 'done' : (n === opts.step ? 'on' : 'todo');
      top += (i ? '<div class="w-9 h-px ' + (n <= opts.step ? 'bg-seed-500' : 'bg-line') + ' mx-2"></div>' : '') +
        '<a href="' + s[1] + '" class="flex items-center gap-2.5 px-2 py-1.5 rounded-lg">' +
        '<span class="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-semibold ' +
        (st === 'done' ? 'bg-seed-600 text-white' : st === 'on' ? 'bg-ink text-white' : 'bg-white border border-line text-stone-400') + '">' +
        (st === 'done' ? '<i class="fas fa-check text-[9px]"></i>' : n) + '</span>' +
        '<span class="leading-tight"><span class="block text-[13px] ' + (st === 'todo' ? 'text-stone-400' : 'text-ink font-medium') + '">' + s[0] + '</span>' +
        '<span class="block text-[10.5px] text-stone-400">' + s[2] + '</span></span></a>';
    });
    top += '</div><div class="flex items-center gap-2.5">' +
      '<span class="text-[12px] text-stone-500"><i class="fas fa-cloud-arrow-up text-seed-500 mr-1.5"></i>Saved 10:42</span>' +
      '<a href="tour.html" class="h-9 px-3.5 rounded-lg border border-line text-[13px] text-ink font-medium flex items-center gap-2 hover:bg-stone-50"><i class="fas fa-vr-cardboard text-stone-500"></i>Preview tour</a>' +
      (opts.cta ? '<a href="' + opts.cta[1] + '" class="h-9 px-4 rounded-lg bg-seed-600 text-white text-[13px] font-medium flex items-center gap-2">' + opts.cta[0] + '<i class="fas fa-arrow-right text-[11px]"></i></a>' : '') +
      '</div></header>';
  }
  document.getElementById('side').outerHTML = side;
  var t = document.getElementById('top');
  if (t) t.outerHTML = top;
}
