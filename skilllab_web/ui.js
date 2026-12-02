/* SkillLab shared design system: tokens, shell (sidebar + access bar), tooltip. */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: '#FAF7F2', ink: '#1B2A2E', muted: '#55666B', line: '#E4DED3',
        brand: { DEFAULT: '#0F5257', dark: '#0A3B3F', soft: '#E3F0EF', mid: '#00897B' },
        amber: { DEFAULT: '#C9781A', soft: '#FBF0DF', deep: '#8A4F0A' },
        ok: '#1E7B4A', warn: '#B4590C', bad: '#B3312B'
      },
      fontFamily: {
        sans: ['"Atkinson Hyperlegible"', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif']
      },
      borderRadius: { xl: '14px', '2xl': '20px' }
    }
  }
};

document.write(`
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
  html,body{background:#FAF7F2;color:#1B2A2E;font-family:"Atkinson Hyperlegible",system-ui,sans-serif;font-size:17px;line-height:1.5;margin:0}
  body{width:1440px;overflow-x:hidden}
  h1,h2,h3,.serif{font-family:Fraunces,Georgia,serif;letter-spacing:-.01em}
  .card{background:#fff;border:1px solid #E4DED3;border-radius:14px}
  .btn{display:inline-flex;align-items:center;gap:10px;min-height:48px;padding:0 20px;border-radius:14px;font-weight:700;font-size:17px;cursor:pointer;white-space:nowrap}
  .btn-primary{background:#0F5257;color:#fff}
  .btn-primary:hover{background:#0A3B3F}
  .btn-ghost{background:#fff;color:#0F5257;border:2px solid #0F5257}
  .btn-quiet{background:#fff;color:#1B2A2E;border:1px solid #E4DED3}
  .chip{display:inline-flex;align-items:center;gap:6px;padding:3px 11px;border-radius:999px;font-size:14px;font-weight:700}
  .label{font-size:14px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#55666B}
  a:focus-visible,button:focus-visible,.focusring{outline:3px solid #C9781A;outline-offset:3px}
  [data-tip]{cursor:default}
  #sl-tip{position:fixed;z-index:99;pointer-events:none;background:#1B2A2E;color:#fff;font-size:14px;padding:7px 11px;border-radius:9px;display:none;max-width:260px;line-height:1.35}
  .bar{border-radius:4px 4px 0 0;transition:opacity .15s}
  .hbar{border-radius:0 4px 4px 0}
  .bar:hover,.hbar:hover{opacity:.78}
</style>`);

const SL = {
  learnerNav: [
    ['home', 'fa-house', 'Home', 'dashboard.html'],
    ['paths', 'fa-route', 'Learning paths', '#'],
    ['missions', 'fa-flag-checkered', 'Missions', 'mission.html'],
    ['builder', 'fa-shapes', 'Prompt builder', 'prompt-builder.html'],
    ['skills', 'fa-chart-simple', 'My skills', 'skills.html'],
    ['safety', 'fa-shield-heart', 'Staying safe', '#'],
    ['portfolio', 'fa-folder-open', 'My portfolio', '#']
  ],
  staffNav: [
    ['workshops', 'fa-people-roof', 'Workshops', 'instructor.html'],
    ['people', 'fa-user-group', 'Participants', '#'],
    ['curriculum', 'fa-book-open', 'Lesson plans', '#'],
    ['volunteers', 'fa-hand-holding-heart', 'Volunteers', '#'],
    ['partners', 'fa-building-columns', 'Partner sites', '#'],
    ['research', 'fa-flask', 'Research data', '#'],
    ['reports', 'fa-file-lines', 'Impact reports', '#']
  ],
  side(active, role) {
    const staff = role === 'staff';
    const items = (staff ? this.staffNav : this.learnerNav).map(([k, ic, t, h]) => `
      <a href="${h}" class="flex items-center gap-3.5 px-4 h-[52px] rounded-xl text-[17px] ${k === active ? 'bg-white text-brand font-bold shadow-sm' : 'text-white/90 hover:bg-white/10'}" ${k === active ? 'aria-current="page"' : ''}>
        <i class="fas ${ic} w-5 text-center"></i><span>${t}</span></a>`).join('');
    const who = staff
      ? ['Dana Whitfield', 'Lead instructor', '1573497019940-1c28c88b4f3e']
      : ['Rosa Delgado', 'Level 2 · Explorer', '1566616213894-2d4e1baee5d8'];
    document.write(`
    <aside class="w-[272px] shrink-0 bg-brand text-white flex flex-col px-4 py-6 min-h-screen">
      <a href="landing.html" class="flex items-center gap-3 px-2 mb-8">
        <span class="w-11 h-11 rounded-xl bg-white text-brand flex items-center justify-center text-xl"><i class="fas fa-seedling"></i></span>
        <span><span class="serif text-[24px] font-semibold leading-none block">SkillLab</span><span class="text-[13px] text-white/75 tracking-wide">${staff ? 'AI4ALL · Instructor' : 'by AI4ALL'}</span></span>
      </a>
      <nav class="space-y-1.5" aria-label="Main">${items}</nav>
      <div class="mt-auto pt-6 space-y-1.5">
        <a href="accessibility.html" class="flex items-center gap-3.5 px-4 h-[52px] rounded-xl text-[17px] ${active === 'access' ? 'bg-white text-brand font-bold' : 'text-white/90 hover:bg-white/10'}"><i class="fas fa-universal-access w-5 text-center"></i>My comfort settings</a>
        <a href="#" class="flex items-center gap-3.5 px-4 h-[52px] rounded-xl text-[17px] text-white/90 hover:bg-white/10"><i class="fas fa-phone w-5 text-center"></i>Talk to a person</a>
        <div class="flex items-center gap-3 px-2 pt-5 mt-3 border-t border-white/20">
          <img src="https://images.unsplash.com/photo-${who[2]}?w=120&h=120&q=70&auto=format&fit=crop&crop=faces" alt="" class="w-11 h-11 rounded-full object-cover border-2 border-white/60">
          <span class="leading-tight"><span class="block font-bold">${who[0]}</span><span class="text-[14px] text-white/75">${who[1]}</span></span>
        </div>
      </div>
    </aside>`);
  },
  /* The access bar: comfort controls stay one click away on every screen. */
  top(crumbs) {
    const c = crumbs.map((x, i) => i === crumbs.length - 1
      ? `<span class="font-bold text-ink">${x}</span>`
      : `<a href="#" class="text-muted hover:text-brand">${x}</a><i class="fas fa-chevron-right text-[11px] text-muted/60"></i>`).join('');
    document.write(`
    <header class="h-[68px] bg-white border-b border-line flex items-center px-8 gap-4">
      <nav class="flex items-center gap-2.5 text-[16px]" aria-label="Breadcrumb">${c}</nav>
      <div class="ml-auto flex items-center gap-2.5" role="group" aria-label="Comfort controls">
        <div class="flex items-center h-11 rounded-xl border border-line overflow-hidden" data-tip="Text size">
          <button class="w-11 h-full text-[14px] font-bold hover:bg-paper">A</button>
          <button class="w-11 h-full text-[18px] font-bold bg-brand-soft text-brand">A</button>
          <button class="w-11 h-full text-[23px] font-bold hover:bg-paper">A</button>
        </div>
        <button class="h-11 px-4 rounded-xl border border-line flex items-center gap-2.5 font-bold hover:bg-paper"><i class="fas fa-volume-high text-brand"></i>Read aloud</button>
        <button class="h-11 px-4 rounded-xl border border-line flex items-center gap-2.5 font-bold hover:bg-paper"><i class="fas fa-circle-half-stroke text-brand"></i>Contrast</button>
        <button class="h-11 px-4 rounded-xl border border-line flex items-center gap-2.5 font-bold hover:bg-paper"><i class="fas fa-globe text-brand"></i>English<i class="fas fa-chevron-down text-[11px] text-muted"></i></button>
      </div>
    </header>`);
  }
};

addEventListener('DOMContentLoaded', () => {
  const t = document.createElement('div'); t.id = 'sl-tip'; document.body.appendChild(t);
  document.addEventListener('mousemove', e => {
    const el = e.target.closest('[data-tip]');
    if (!el) { t.style.display = 'none'; return; }
    t.textContent = el.dataset.tip; t.style.display = 'block';
    t.style.left = Math.min(e.clientX + 14, innerWidth - 280) + 'px'; t.style.top = (e.clientY + 16) + 'px';
  });
});

if (location.hash === '#measure') addEventListener('load', () => setTimeout(() => {
  document.querySelectorAll('.min-h-screen').forEach(e => e.classList.remove('min-h-screen'));
  document.title = 'H=' + Math.max(...[...document.body.children].map(e => e.getBoundingClientRect().bottom + scrollY | 0));
}, 1500));
