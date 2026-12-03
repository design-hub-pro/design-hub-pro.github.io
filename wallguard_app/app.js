// Every image opens full size in a new tab when clicked, even under a gradient overlay.
document.querySelectorAll('img').forEach(function (im) {
  im.title = 'Open image';
  im.addEventListener('error', function () { im.style.background = '#DDE5E3'; });
});
document.addEventListener('click', function (e) {
  var hit = document.elementsFromPoint(e.clientX, e.clientY);
  for (var i = 0; i < hit.length; i++) {
    if (hit[i].tagName === 'IMG') { window.open(hit[i].src, '_blank', 'noopener'); return; }
    if (hit[i].closest && hit[i].closest('.btn, .tabbar, .card')) { if (!hit[i].querySelector || !hit[i].querySelector('img')) return; }
  }
});
