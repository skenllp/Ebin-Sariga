/* Storybook: 3 pages, 2 illustrated panels each */
(function () {
  'use strict';
  var root = document.getElementById('storybook');
  if (!root) return;
  var pages = root.querySelectorAll('.sb-page');
  var prev = document.getElementById('sbPrev');
  var next = document.getElementById('sbNext');
  var count = document.getElementById('sbCount');
  var cur = 0, startX = null;

  function show(i) {
    if (i < 0 || i >= pages.length || i === cur) return;
    var old = pages[cur];
    old.classList.remove('is-active');
    old.classList.add('is-leaving');
    setTimeout(function () { old.classList.remove('is-leaving'); }, 350);
    cur = i;
    pages[cur].classList.add('is-active');
    update();
    var top = root.getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }
  function update() {
    count.textContent = '0' + (cur + 1) + ' / 0' + pages.length;
    prev.disabled = cur === 0;
    next.disabled = cur === pages.length - 1;
  }
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 70) show(dx < 0 ? cur + 1 : cur - 1);
    startX = null;
  });
  update();
})();
