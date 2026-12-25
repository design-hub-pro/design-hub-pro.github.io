// Draws hexagon radar charts. Usage: <svg data-radar data-size="220" data-labels="A,B,C,D,E,F" data-series='[{"v":[..6 values 0-10..],"fill":"rgba()","stroke":"#hex"}]'>
(function () {
  function pt(cx, cy, r, i) {
    var a = (Math.PI / 180) * (-90 + i * 60);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  document.querySelectorAll('svg[data-radar]').forEach(function (svg) {
    var size = +svg.getAttribute('data-size') || 220;
    var pad = +svg.getAttribute('data-pad') || 34;
    var cx = size / 2, cy = size / 2, R = size / 2 - pad;
    var labels = (svg.getAttribute('data-labels') || '').split(',');
    var series = JSON.parse(svg.getAttribute('data-series') || '[]');
    var dark = svg.hasAttribute('data-dark');
    var grid = dark ? 'rgba(255,255,255,0.18)' : 'rgba(23,35,28,0.10)';
    var txt = dark ? 'rgba(255,255,255,0.85)' : '#4A5650';
    var html = '';
    [0.25, 0.5, 0.75, 1].forEach(function (k) {
      var p = [];
      for (var i = 0; i < 6; i++) p.push(pt(cx, cy, R * k, i).join(','));
      html += '<polygon points="' + p.join(' ') + '" fill="none" stroke="' + grid + '" stroke-width="1"/>';
    });
    for (var i = 0; i < 6; i++) {
      var e = pt(cx, cy, R, i);
      html += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0] + '" y2="' + e[1] + '" stroke="' + grid + '"/>';
    }
    series.forEach(function (s) {
      var p = s.v.map(function (v, i) { return pt(cx, cy, R * v / 10, i).join(','); });
      html += '<polygon points="' + p.join(' ') + '" fill="' + s.fill + '" stroke="' + s.stroke + '" stroke-width="2.2" stroke-linejoin="round"' + (s.dash ? ' stroke-dasharray="5 4"' : '') + '/>';
      if (s.dots) s.v.forEach(function (v, i) {
        var q = pt(cx, cy, R * v / 10, i);
        html += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.6" fill="#fff" stroke="' + s.stroke + '" stroke-width="2"/>';
      });
    });
    labels.forEach(function (l, i) {
      var q = pt(cx, cy, R + 18, i);
      var anchor = Math.abs(q[0] - cx) < 4 ? 'middle' : (q[0] > cx ? 'start' : 'end');
      var dx = anchor === 'start' ? -6 : anchor === 'end' ? 6 : 0;
      html += '<text x="' + (q[0] + dx) + '" y="' + (q[1] + 4) + '" text-anchor="' + anchor + '" font-size="11" font-weight="700" fill="' + txt + '" font-family="Inter, sans-serif">' + l + '</text>';
    });
    svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
    svg.innerHTML = html;
  });
})();
