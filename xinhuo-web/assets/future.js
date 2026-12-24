/* 过去与未来 · 棱角剪贴版画长卷 + 页内真实影像放映层 */
(function () {
  'use strict';

  var ACTS = {
    1: {
      bvid: 'BV1Ks411h7XV',
      no: '01', actName: '第一幕',
      era: '早期 · 乡土书场',
      title: '炕头一盏灯',
      name: '《怀抱三弦走四方》（延安电视台纪录片）',
      by: 'Bilibili · UP主 羊瞄鱼 · 2017',
      dur: '31:45',
      desc: '延安电视台纪录片《怀抱三弦走四方》，记录盲艺人走乡串户、以说书谋生的真实书场。',
      moreLabel: '', moreUrl: ''
    },
    2: {
      bvid: 'BV1GK4y1e7Mw',
      no: '02', actName: '第二幕',
      era: '1930s–40s · 边区革新',
      title: '边区新书',
      name: '《【陕北说书绝版资料】韩起祥先生在延安大学的课堂录像》',
      by: 'Bilibili · UP主 休道我言語多必有奸詐 · 2020 上传',
      dur: '07:38',
      desc: '韩起祥先生在延安大学的课堂录像。边区时期，他把说书从“说古”转向“说新”，编演《刘巧团圆》《翻身记》。',
      moreLabel: '《翻身记》1958 年实况录音（40:14）',
      moreUrl: 'https://www.bilibili.com/video/BV1zG12YnEZ6/'
    },
    3: {
      bvid: 'BV1uL4y1L7Lh',
      no: '03', actName: '第三幕',
      era: '1980s–90s · 改革开放',
      title: '走场大书',
      name: '《陕北说书大师 张俊功〈王贵与李香香〉》（何志铭导演）',
      by: 'Bilibili · UP主 陕北文化 · 2022 上传',
      dur: '01:33',
      desc: '张俊功与乐师们在户外弹唱的珍贵影像。改革开放后，单人坐场发展为多人走场，加入二胡、板胡、笛子。',
      moreLabel: '《陕北说书 张俊功 快嘴》（52:44）',
      moreUrl: 'https://www.bilibili.com/video/BV1PVsuepEot/'
    },
    4: {
      bvid: 'BV1qkddB4Ez3',
      no: '04', actName: '第四幕',
      era: '2000s 至今 · 当代舞台',
      title: '登台入戏',
      name: '《陕北说书〈刮大风〉· 2026 微博文化之夜》',
      by: 'Bilibili · UP主 陕北说书艺人熊竹英 · 2026',
      dur: '01:36',
      desc: '2026 微博文化之夜，熊竹英在晚会舞台上演出《刮大风》。从书场到剧场，陕北说书走进当代舞台。',
      moreLabel: '陕北说书登上 2026 央视元宵晚会（00:16）',
      moreUrl: 'https://www.bilibili.com/video/BV1x2PJztERU/'
    },
    5: {
      bvid: 'BV1dw4m167JS',
      no: '05', actName: '第五幕',
      era: '2020s · 游戏与影视',
      title: '游戏与银幕',
      name: '《陕北说书｜〈黑神话：悟空〉黄风岭主题曲「黄风起兮」》',
      by: 'Bilibili · UP主 JLRS-jayfm · 2024',
      dur: '03:06',
      desc: '《黑神话：悟空》黄风岭主题曲《黄风起兮》，由陕北说书艺人熊竹英演唱；2025 年动画电影《浪浪山小妖怪》又请来延川说书匠高永原，让陕北说书回荡银幕。',
      moreLabel: '高永原陕北说书亮相电影《浪浪山小妖怪》（01:02）',
      moreUrl: 'https://www.bilibili.com/video/BV1wtWbzcEbN/'
    }
  };

  var KEYS = [1, 2, 3, 4, 5];
  var BASE_TITLE = '过去与未来 · 陕北说书';
  var current = 1;
  var lastFocus = null;

  var reel = document.getElementById('reel');
  if (!reel) return;

  var panel = reel.querySelector('.reel-panel');
  var frame = document.getElementById('reelFrame');
  var closeBtn = reel.querySelector('.reel-close');
  var els = {
    poster: document.getElementById('reelPoster'),
    kicker: document.getElementById('reelKicker'),
    src: document.getElementById('reelSrc'),
    era: document.getElementById('reelEra'),
    title: document.getElementById('reelTitle'),
    desc: document.getElementById('reelDesc'),
    name: document.getElementById('reelName'),
    by: document.getElementById('reelBy'),
    dur: document.getElementById('reelDur'),
    link: document.getElementById('reelLink'),
    more: document.getElementById('reelMore'),
    prev: document.getElementById('reelPrev'),
    next: document.getElementById('reelNext'),
    count: document.getElementById('reelCount')
  };

  function embedUrl(bvid) {
    return 'https://player.bilibili.com/player.html?bvid=' + bvid +
      '&page=1&high_quality=1&danmaku=0';
  }

  function watchUrl(bvid) {
    return 'https://www.bilibili.com/video/' + bvid + '/';
  }

  function fill(d) {
    els.kicker.textContent = '影像 ' + d.no;
    els.src.textContent = d.by.replace('Bilibili · ', '') + ' · ' + d.dur;
    els.era.textContent = d.era;
    els.title.textContent = d.title;
    els.desc.textContent = d.desc;
    els.name.textContent = d.name;
    els.by.textContent = d.by;
    els.dur.textContent = d.dur;
    els.link.href = watchUrl(d.bvid);
    if (d.moreUrl) {
      els.more.href = d.moreUrl;
      els.more.textContent = '延伸观看：' + d.moreLabel + ' ↗';
      els.more.hidden = false;
    } else {
      els.more.hidden = true;
      els.more.removeAttribute('href');
      els.more.textContent = '';
    }
    els.count.textContent = d.no + ' / 05';
    frame.title = '真实影像播放器：' + d.name;
    document.title = d.title + ' · 真实影像 · 陕北说书';
  }

  function setQuery(n) {
    try {
      var u = new URL(window.location.href);
      u.searchParams.set('act', String(n));
      window.history.replaceState(null, '', u.href);
    } catch (e) {
      /* file:// 下可能不允许改写地址，忽略即可 */
    }
  }

  function clearQuery() {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.has('act')) {
        u.searchParams.delete('act');
        window.history.replaceState(null, '', u.href);
      }
    } catch (e) { /* ignore */ }
  }

  function openAct(n, opts) {
    var d = ACTS[n];
    if (!d) return;
    opts = opts || {};
    current = n;
    fill(d);
    if (opts.update !== false) setQuery(n);

    if (reel.hidden) {
      lastFocus = document.activeElement;
      document.body.classList.add('reel-open');
      reel.hidden = false;
      if (opts.focus !== false) {
        closeBtn.focus({ preventScroll: true });
      }
    }
    reel.classList.remove('is-ready');
    if (els.poster) els.poster.src = 'assets/future/act' + n + '.jpg';
    frame.src = embedUrl(d.bvid);
    panel.scrollTop = 0;
  }

  function closeReel() {
    if (reel.hidden) return;
    reel.hidden = true;
    reel.classList.remove('is-ready');
    frame.src = 'about:blank';
    document.body.classList.remove('reel-open');
    document.title = BASE_TITLE;
    clearQuery();
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus({ preventScroll: true });
    }
  }

  function step(dir) {
    var i = KEYS.indexOf(current);
    var next = KEYS[(i + dir + KEYS.length) % KEYS.length];
    openAct(next, { update: true, focus: false });
  }

  document.querySelectorAll('.scene[data-act]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      openAct(Number(card.getAttribute('data-act')), { update: true });
    });
  });

  reel.querySelectorAll('[data-reel-close]').forEach(function (el) {
    el.addEventListener('click', closeReel);
  });
  frame.addEventListener('load', function () {
    if (!reel.hidden && frame.src && frame.src !== 'about:blank') {
      reel.classList.add('is-ready');
    }
  });
  els.prev.addEventListener('click', function () { step(-1); });
  els.next.addEventListener('click', function () { step(1); });

  document.addEventListener('keydown', function (e) {
    if (reel.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeReel();
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
      return;
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
      return;
    }
    if (e.key === 'Tab') {
      var nodes = Array.prototype.slice.call(
        panel.querySelectorAll('a[href],button:not([disabled]),iframe,[tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
      if (!nodes.length) return;
      var first = nodes[0];
      var last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  /* 支持直接打开 future.html?act=3 或 #watch-3 */
  var m = window.location.search.match(/[?&]act=([1-5])\b/);
  if (!m) m = window.location.hash.match(/#watch-([1-5])\b/);
  if (m) {
    var initial = Number(m[1]);
    window.setTimeout(function () {
      openAct(initial, { update: false });
    }, 80);
  }
})();
