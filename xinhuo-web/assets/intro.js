/* 人物介绍页：透明热区翻页、纸色转场、键盘操作 */
(function () {
  var html = document.documentElement;
  var body = document.body;
  var activeId = body.getAttribute('data-person');
  var ORDER = ['zhang-jungong', 'jie-mingsheng', 'han-qixiang', 'han-yinglian', 'xiong-zhuying'];
  var backLink = document.querySelector('.hot-back');
  var moreLink = document.querySelector('.hot-more');
  var leaving = false;

  function leaveTo(href) {
    if (!href || leaving) return;
    leaving = true;
    html.classList.add('is-leaving');
    setTimeout(function () { window.location.href = href; }, 320);
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a.hot') : null;
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    leaveTo(a.getAttribute('href'));
  });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'Escape' && backLink) {
      leaveTo(backLink.getAttribute('href'));
      return;
    }
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    var i = ORDER.indexOf(activeId);
    if (i < 0) return;
    var next = e.key === 'ArrowRight'
      ? ORDER[(i + 1) % ORDER.length]
      : ORDER[(i - 1 + ORDER.length) % ORDER.length];
    leaveTo(next + '.html');
  });

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      leaving = false;
      html.classList.remove('is-leaving');
    }
  });
})();
