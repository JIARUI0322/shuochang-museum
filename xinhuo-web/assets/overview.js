(function () {
  'use strict';

  /* =========================================================
     数据：五个人物 + 一位承上启下的“贺连善”小节点
     位置均为 1200 × 700 设计坐标（舞台中心锚点）
     ========================================================= */
  var PEOPLE = {
    'han-qixiang': {
      name: '韩起祥', years: '1914—1989', relation: '师承杜维新', tag: '一人一台戏的改造者',
      x: 320, y: 156, cut: 'assets/people/han-qixiang.png',
      href: 'pages/han-qixiang.html', no: '01', source: true
    },
    'zhang-jungong': {
      name: '张俊功', years: '1932—2008', relation: '师承韩起祥', tag: '陕北说书的一代宗师',
      x: 780, y: 152, cut: 'assets/people/zhang-jungong.png',
      href: 'pages/zhang-jungong.html', no: '02'
    },
    'han-yinglian': {
      name: '韩应莲', years: '1957—', relation: '韩起祥之女', tag: '父女相承，延续陕北新貌',
      x: 178, y: 480, cut: 'assets/people/han-yinglian.png',
      href: 'pages/han-yinglian.html', no: '03'
    },
    'jie-mingsheng': {
      name: '解明生', years: '1951—', relation: '师承张俊功', tag: '乡土唱腔与当代舞台的衔接者',
      x: 590, y: 484, cut: 'assets/people/jie-mingsheng.png',
      href: 'pages/jie-mingsheng.html', no: '04'
    },
    'xiong-zhuying': {
      name: '熊竹英', years: '1975—', relation: '师承贺连善', tag: '最具代表的当代声音',
      x: 1008, y: 478, cut: 'assets/people/xiong-zhuying.png',
      href: 'pages/xiong-zhuying.html', no: '05'
    }
  };
  var ORDER = ['han-qixiang', 'zhang-jungong', 'han-yinglian', 'jie-mingsheng', 'xiong-zhuying'];

  var BRIDGE = {
    id: 'he-lianshan', name: '贺连善', alias: '贺四', tag: '张俊功弟子 · 熊竹英之师',
    x: 952, y: 316
  };

  /* 丝带路径：全部为无箭头的飘带曲线；纸签坐标已避让丝带、名牌与舞台 */
  var EDGES = [
    { from: 'han-qixiang', to: 'zhang-jungong', label: '师承',
      d: 'M 476 150 C 508 108 552 88 584 102 C 604 111 614 128 624 148', lx: 552, ly: 75, rot: -2 },
    { from: 'han-qixiang', to: 'han-yinglian', label: '父女相承',
      d: 'M 200 252 C 162 284 112 310 112 342 C 112 362 108 380 114 394', lx: 62, ly: 316, rot: -3 },
    { from: 'zhang-jungong', to: 'jie-mingsheng', label: '师徒',
      d: 'M 660 250 C 632 288 588 318 562 350 C 552 364 550 378 558 390', lx: 544, ly: 314, rot: -2 },
    { from: 'zhang-jungong', to: 'he-lianshan', label: '',
      d: 'M 866 252 C 902 258 934 268 952 284', lx: 962, ly: 233, rot: 2 },
    { from: 'he-lianshan', to: 'xiong-zhuying', label: '再传',
      d: 'M 950 349 C 964 362 980 376 992 388', lx: 990, ly: 365, rot: -3 }
  ];

  var $ = function (s, root) { return (root || document).querySelector(s); };
  var NS = 'http://www.w3.org/2000/svg';

  var stage = $('#stage'), stageArea = $('#stageArea'), stageInner = $('#stageInner');
  var nodesBox = $('#nodes'), edgesBase = $('#edgesBase'), edgesFocus = $('#edgesFocus');
  var veil = $('#veil'), torchGlow = $('#torchGlow'), lens = $('#lens');
  var hint = $('#hint'), hintB = $('#hintB');
  var launch = $('#launch'), launchName = $('#launchName'), launchTag = $('#launchTag');
  var secretEl = $('#secretLighthouse');
  var nodeEls = {};

  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
                    (!window.matchMedia('(pointer: coarse)').matches && window.matchMedia('(hover: hover)').matches);
  /* 桌面端（含无触控的笔记本）启用提灯；触屏设备直接展示全景 */
  finePointer = !window.matchMedia('(pointer: coarse)').matches;
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isMobileLayout = function () { return window.matchMedia('(max-width: 820px)').matches; };

  /* =========================================================
     构建师承丝带（飘带 + 纸签 + 流光）
     ========================================================= */
  /* 书签轮廓：左端圆角、右端燕尾缺口 */
  function bookmarkPath(w, h) {
    var xL = -w / 2, xR = w / 2, yT = -h / 2, yB = h / 2, notch = 7, r = 4;
    return 'M ' + (xL + r) + ' ' + yT +
      ' H ' + (xR - 1.5) +
      ' L ' + xR + ' ' + (yT + 2.4) +
      ' L ' + (xR - notch) + ' 0' +
      ' L ' + xR + ' ' + (yB - 2.4) +
      ' L ' + (xR - 1.5) + ' ' + yB +
      ' H ' + (xL + r) +
      ' Q ' + xL + ' ' + yB + ' ' + xL + ' ' + (yB - r) +
      ' V ' + (yT + r) +
      ' Q ' + xL + ' ' + yT + ' ' + (xL + r) + ' ' + yT + ' Z';
  }

  /* 书签纸签：纸面 + 穿孔红线小穗 + 燕尾 + 朱砂小印 */
  function tagMarkup(e, layer) {
    if (!e.label) return '';
    var h = 25;
    var w = Math.round(e.label.length * 13.5 + 42);
    var xL = -w / 2, xR = w / 2;
    var hx = xL + 11.5;
    var sealX = xR - 13.5;
    var d = bookmarkPath(w, h);
    var rot = e.rot || 0;
    return '<g class="edge-tag" transform="translate(' + e.lx + ' ' + e.ly + ') rotate(' + rot + ')" filter="url(#tagShadow-' + layer + ')">' +
      '<path class="tag-paper" d="' + d + '" fill="url(#tagGrad-' + layer + ')"/>' +
      '<path class="tag-crease" d="M ' + (xL + 5) + ' -10.8 H ' + (xR - 9) + '"/>' +
      '<path class="tag-cord" d="M ' + hx + ' -1 C ' + (hx - 6) + ' -9 ' + (hx - 15) + ' -8 ' + (hx - 15.5) + ' -2 C ' + (hx - 16) + ' 2 ' + (hx - 13) + ' 5 ' + (hx - 10) + ' 5.8"/>' +
      '<g class="tag-tassel"><path d="M ' + (hx - 10) + ' 6.2 L ' + (hx - 13) + ' 15 M ' + (hx - 9.4) + ' 6.4 L ' + (hx - 9.4) + ' 16 M ' + (hx - 8.8) + ' 6.2 L ' + (hx - 6) + ' 15"/></g>' +
      '<circle class="tag-knot" cx="' + (hx - 9.7) + '" cy="5.8" r="1.7"/>' +
      '<circle class="tag-hole" cx="' + hx + '" cy="0" r="2.7"/>' +
      '<circle class="tag-ring" cx="' + hx + '" cy="0" r="3.1"/>' +
      '<text class="tag-text" x="' + (xL + 20.5) + '" y="0.5">' + e.label + '</text>' +
      '<g class="tag-seal" transform="translate(' + sealX + ' 0)">' +
        '<rect x="-4.5" y="-4.5" width="9" height="9" rx="1.2" fill="#a63d2b"/>' +
        '<path d="M-2.2 -2.2 H2.2 V2.2 H-2.2 Z M0 -2.2 V2.2 M-2.2 0 H2.2" fill="none" stroke="#f3e3c8" stroke-width=".85" opacity=".82"/>' +
      '</g>' +
    '</g>';
  }

  function buildEdges(svg, focus) {
    var layer = focus ? 'focus' : 'base';
    svg.innerHTML =
      '<defs>' +
        '<linearGradient id="tagGrad-' + layer + '" x1="0" y1="0" x2=".9" y2="1">' +
          '<stop offset="0" stop-color="' + (focus ? '#4c3320' : '#3c2919') + '"/>' +
          '<stop offset=".55" stop-color="' + (focus ? '#372418' : '#2c1c12') + '"/>' +
          '<stop offset="1" stop-color="' + (focus ? '#291a11' : '#20130c') + '"/>' +
        '</linearGradient>' +
        '<filter id="tagShadow-' + layer + '" x="-35%" y="-45%" width="180%" height="210%">' +
          '<feDropShadow dx="0" dy="2.2" stdDeviation="1.7" flood-color="#050302" flood-opacity="' + (focus ? '.5' : '.38') + '"/>' +
        '</filter>' +
      '</defs>';

    EDGES.forEach(function (e, i) {
      var g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'edge');
      g.setAttribute('data-edge', String(i));
      g.style.setProperty('--i', String(i));

      g.innerHTML =
        '<path class="silk-shadow" d="' + e.d + '"/>' +
        '<path class="silk-ribbon" d="' + e.d + '"/>' +
        '<path class="silk-sheen" d="' + e.d + '"/>' +
        '<path class="silk-core" d="' + e.d + '"/>' +
        (focus ? '<path class="silk-flow" d="' + e.d + '"/><path class="silk-flow silk-flow-2" d="' + e.d + '"/>' : '') +
        tagMarkup(e, layer);

      svg.appendChild(g);
      if (focus) {
        var core = g.querySelector('.silk-core');
        var len = core.getTotalLength ? Math.ceil(core.getTotalLength()) + 4 : 420;
        g.style.setProperty('--len', String(len));
      }
    });
  }
  buildEdges(edgesBase, false);
  buildEdges(edgesFocus, true);

  /* =========================================================
     构建人物舞台
     ========================================================= */
  function valanceSVG() {
    return '' +
      '<svg class="valance" viewBox="0 0 276 58" preserveAspectRatio="none" aria-hidden="true">' +
        /* 两侧垂带 */
        '<path d="M0 2 H28 C 22 16 20 34 24 52 L10 57 C 4 40 2 20 0 6 Z" fill="#3e110e"/>' +
        '<path d="M276 2 H248 C 254 16 256 34 252 52 L266 57 C 272 40 274 20 276 6 Z" fill="#3e110e"/>' +
        /* 三连幔：中间浅、两侧深，给人物头部留出空间 */
        '<path d="M0 0 H276 V10 C 260 27 244 35 228 35 C 204 35 186 25 172 12 C 162 21 150 23 138 23 C 126 23 114 21 104 12 C 90 25 72 35 48 35 C 32 35 16 27 0 10 Z" fill="#5c1d17"/>' +
        /* 绒面亮部 */
        '<path d="M0 2 H276 V8 C 252 15 230 20 208 21 C 192 28 174 22 160 16 C 152 20 144 21 138 21 C 132 21 124 20 116 16 C 102 22 84 28 68 21 C 46 20 24 15 0 8 Z" fill="#7a2c21" opacity=".55"/>' +
        /* 金线滚边 */
        '<path d="M0 10 C 16 27 32 35 48 35 C 72 35 90 25 104 12 C 114 21 126 23 138 23 C 150 23 162 21 172 12 C 186 25 204 35 228 35 C 244 35 260 27 276 10" fill="none" stroke="#d6ac6e" stroke-width="2.2" opacity=".92"/>' +
        '<path d="M16 18 C 26 28 38 31 50 31 M260 18 C 250 28 238 31 226 31 M112 18 C 120 24 128 26 138 26 C 148 26 156 24 164 18" fill="none" stroke="#e8c48c" stroke-width=".9" opacity=".42"/>' +
        /* 幔尖小穗与中心花结 */
        '<path d="M104 12 C 104 18 102 23 98 27 M172 12 C 172 18 174 23 178 27" fill="none" stroke="#c99c5f" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>' +
        '<g fill="#d2a76a"><circle cx="138" cy="12" r="5.4"/><circle cx="104" cy="11" r="2.8"/><circle cx="172" cy="11" r="2.8"/></g>' +
        '<g fill="#8f3326"><circle cx="138" cy="12" r="2.4"/><circle cx="104" cy="11" r="1.2"/><circle cx="172" cy="11" r="1.2"/></g>' +
        /* 垂带金穗 */
        '<g fill="#d2a76a" opacity=".82"><circle cx="8" cy="54" r="1.5"/><circle cx="13" cy="56" r="1.5"/><circle cx="18" cy="54" r="1.5"/><circle cx="258" cy="54" r="1.5"/><circle cx="263" cy="56" r="1.5"/><circle cx="268" cy="54" r="1.5"/></g>' +
      '</svg>';
  }

  function crestSVG() {
    return '' +
      '<svg class="crest" viewBox="0 0 104 42" aria-hidden="true">' +
        /* 两侧卷草 */
        '<path d="M4 33 C 10 30 14 24 21 23 C 29 22 35 27 40 33" fill="none" stroke="#d4aa6c" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M100 33 C 94 30 90 24 83 23 C 75 22 69 27 64 33" fill="none" stroke="#d4aa6c" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M10 36 C 20 39 30 35 34 29" fill="none" stroke="#b08652" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>' +
        '<path d="M94 36 C 84 39 74 35 70 29" fill="none" stroke="#b08652" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>' +
        /* 中央扇贝 */
        '<path d="M37 35 C 37 24 44 16 52 16 C 60 16 67 24 67 35 Z" fill="#b08652" stroke="#e7c692" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M52 35 L42 26 M52 35 L47 20 M52 35 L52 18 M52 35 L57 20 M52 35 L62 26" fill="none" stroke="#f1d8a6" stroke-width="1" stroke-linecap="round" opacity=".75"/>' +
        '<circle cx="52" cy="34" r="4.4" fill="#7a2a20" stroke="#e7c692" stroke-width="1.5"/>' +
        '<circle cx="52" cy="34" r="1.5" fill="#f0d29c"/>' +
      '</svg>';
  }

  function sourceOrnaments() {
    return '' +
      '<span class="source-aura" aria-hidden="true"></span>' +
      '<svg class="source-carving" viewBox="0 0 304 190" aria-hidden="true">' +
        '<g fill="none" stroke="#e4bf7c" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M36 40 C44 21 62 14 82 16 C71 21 65 29 64 40" stroke-width="1.7"/>' +
          '<path d="M268 40 C260 21 242 14 222 16 C233 21 239 29 240 40" stroke-width="1.7"/>' +
          '<path d="M61 21 C69 26 73 34 73 42 C67 38 61 34 59 28" stroke-width="1.1" opacity=".82"/>' +
          '<path d="M243 21 C235 26 231 34 231 42 C237 38 243 34 245 28" stroke-width="1.1" opacity=".82"/>' +
          '<path d="M13 62 C19 51 27 48 34 50 C28 55 24 61 24 69" stroke-width="1.35"/>' +
          '<path d="M291 62 C285 51 277 48 270 50 C276 55 280 61 280 69" stroke-width="1.35"/>' +
          '<path d="M8 88 C13 98 13 108 8 118 M296 88 C291 98 291 108 296 118" stroke-width="1.2" opacity=".8"/>' +
          '<path d="M18 148 h18 M268 148 h18" stroke-width="1.1" opacity=".72"/>' +
          '<path d="M24 160 C30 166 38 166 44 160 M260 160 C266 166 274 166 280 160" stroke-width="1" opacity=".55"/>' +
        '</g>' +
        '<g fill="#e3bd78">' +
          '<path d="M43 132 l5 -5 l5 5 l-5 5 Z"/><path d="M251 132 l5 -5 l5 5 l-5 5 Z"/>' +
          '<path d="M152 2 l6 6 l-6 6 l-6 -6 Z"/>' +
        '</g>' +
        '<g fill="none" stroke="#f0d39b" stroke-width="1" opacity=".62">' +
          '<circle cx="152" cy="8" r="2.2"/><circle cx="48" cy="132" r="2"/><circle cx="256" cy="132" r="2"/>' +
        '</g>' +
      '</svg>' +
      '<span class="source-mark" aria-hidden="true">源</span>';
  }

  function personHTML(p) {
    return '' +
      '<span class="theatre" aria-hidden="true">' +
        '<span class="stage-shadow"></span>' +
        '<span class="stage-glow"></span>' +
        '<span class="proscenium"></span>' +
        '<span class="opening">' +
          '<img class="stage-scene" src="assets/scenes/stage-hills.svg" alt="" draggable="false" />' +
          '<span class="stage-figure"><img src="' + p.cut + '" alt="" draggable="false" /></span>' +
          '<span class="stage-light"></span>' +
          '<span class="stage-shade"></span>' +
          '<span class="curtain curtain-l"></span>' +
          '<span class="curtain curtain-r"></span>' +
          '<span class="footlights"></span>' +
          '<span class="tie tie-l"></span>' +
          '<span class="tie tie-r"></span>' +
          valanceSVG() +
        '</span>' +
        '<span class="pillar l"></span><span class="pillar r"></span>' +
        crestSVG() +
        '<span class="step step-top"></span>' +
        '<span class="step step-bottom"></span>' +
        (p.source ? sourceOrnaments() : '') +
      '</span>' +
      '<span class="plate">' +
        '<span class="name-row"><b class="name">' + p.name + '</b><i class="years">' + p.years + '</i></span>' +
        '<span class="tagline">' + p.tag + '</span>' +
        '<span class="enter">走进舞台<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></span>' +
      '</span>';
  }

  ORDER.forEach(function (id) {
    var p = PEOPLE[id];
    var a = document.createElement('a');
    a.className = 'person';
    a.id = 'p-' + id;
    a.href = p.href;
    a.dataset.id = id;
    a.style.left = p.x + 'px';
    a.style.top = p.y + 'px';
    a.setAttribute('aria-label', p.name + '，' + p.years + '，' + p.tag + '，' + p.relation + '。停留可拉开舞台幕布，按回车或点击进入人物介绍');
    a.innerHTML = personHTML(p);
    nodesBox.appendChild(a);
    nodeEls[id] = a;
  });

  (function buildBridge() {
    var b = document.createElement('div');
    b.className = 'bridge';
    b.id = 'p-' + BRIDGE.id;
    b.dataset.id = BRIDGE.id;
    b.tabIndex = 0;
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', '贺连善，又称贺四，张俊功弟子，熊竹英之师。停留或点击可点亮这段师承。');
    b.style.left = BRIDGE.x + 'px';
    b.style.top = BRIDGE.y + 'px';
    b.innerHTML = '' +
      '<span class="bridge-glow" aria-hidden="true"></span>' +
      '<span class="bridge-node" aria-hidden="true"><b>贺连善</b><i>贺四</i></span>';
    nodesBox.appendChild(b);
    nodeEls[BRIDGE.id] = b;
  })();

  /* 浮尘 */
  (function motes() {
    var box = $('#motes');
    var n = 12;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      s.className = 'mote';
      s.style.left = (4 + Math.random() * 92).toFixed(2) + '%';
      s.style.top = (8 + Math.random() * 84).toFixed(2) + '%';
      s.style.animationDuration = (16 + Math.random() * 18).toFixed(1) + 's';
      s.style.animationDelay = (-Math.random() * 28).toFixed(1) + 's';
      s.style.setProperty('--ms', (0.65 + Math.random() * 1.05).toFixed(2));
      if (Math.random() < 0.22) {
        s.style.width = '3.4px';
        s.style.height = '3.4px';
        s.style.boxShadow = '0 0 14px rgba(255,226,176,.9)';
      }
      box.appendChild(s);
    }
  })();

  /* =========================================================
     尺寸适配：等比缩放 1200×700 的舞台
     ========================================================= */
  var stageScale = 1;
  function fitStage() {
    if (isMobileLayout()) return;
    var rect = stageArea.getBoundingClientRect();
    var availW = Math.max(280, rect.width * 0.94);
    var availH = Math.max(220, rect.height - 10);
    var w = Math.min(1200, availW, availH * 1200 / 700);
    var h = w * 700 / 1200;
    stage.style.width = w + 'px';
    stage.style.height = h + 'px';
    stageScale = w / 1200;
    stageInner.style.left = (-420 * stageScale) + 'px';
    stageInner.style.top = (-420 * stageScale) + 'px';
    stageInner.style.transform = 'scale(' + stageScale + ')';
  }

  /* =========================================================
     手电筒：平滑跟随的暖光
     ========================================================= */
  var torch = { x: 600, y: 350, tx: 600, ty: 350, r: 0.1, tr: 0.1, power: 0, tpower: 0 };
  var TORCH_R = 330;
  var pointerInStage = false;

  function toStage(clientX, clientY) {
    var rect = stage.getBoundingClientRect();
    var s = rect.width / 1200 || 1;
    return { x: (clientX - rect.left) / s, y: (clientY - rect.top) / s };
  }

  function applyTorch() {
    stageInner.style.setProperty('--tx', torch.x.toFixed(2) + 'px');
    stageInner.style.setProperty('--ty', torch.y.toFixed(2) + 'px');
    stageInner.style.setProperty('--vx', (torch.x + 420).toFixed(2) + 'px');
    stageInner.style.setProperty('--vy', (torch.y + 420).toFixed(2) + 'px');
    stageInner.style.setProperty('--tr', Math.max(0.1, torch.r).toFixed(2) + 'px');
    torchGlow.style.opacity = torch.power.toFixed(3);
  }

  function snapTorch() {
    if (!reducedMotion && !document.hidden) return;
    torch.x = torch.tx; torch.y = torch.ty;
    torch.r = torch.tr; torch.power = torch.tpower;
    applyTorch();
  }

  function tick() {
    torch.x += (torch.tx - torch.x) * 0.15;
    torch.y += (torch.ty - torch.y) * 0.15;
    torch.r += (torch.tr - torch.r) * 0.14;
    torch.power += (torch.tpower - torch.power) * 0.12;
    applyTorch();
    requestAnimationFrame(tick);
  }
  if (!reducedMotion) requestAnimationFrame(tick);

  /* =========================================================
     点亮逻辑
     ========================================================= */
  var hoverId = null;     // 鼠标停留
  var focusId = null;     // 键盘焦点
  var pinnedId = null;    // 从人物页返回时保留的灯 / 点击贺连善
  var loadingAt = Date.now();
  var launching = false;

  function edgesFor(id) {
    var idx = [];
    EDGES.forEach(function (e, i) {
      if (e.from === id || e.to === id) idx.push(i);
    });
    return idx;
  }

  function clearClasses() {
    Object.keys(nodeEls).forEach(function (k) {
      nodeEls[k].classList.remove('is-lit', 'is-peer');
    });
    Array.prototype.forEach.call(edgesFocus.children, function (g) {
      if (g.classList && g.classList.contains('edge')) g.classList.remove('is-on');
    });
    stageInner.classList.remove('has-lit');
  }

  function applyLit(id, fromPin) {
    clearClasses();
    var el = nodeEls[id];
    if (!el) return;
    el.classList.add('is-lit');
    stageInner.classList.add('has-lit');

    /* 关联人物与丝带一起亮起 */
    var related = {};
    edgesFor(id).forEach(function (i) {
      var e = EDGES[i];
      var other = e.from === id ? e.to : e.from;
      if (other !== id) related[other] = true;
      var g = edgesFocus.querySelector('.edge[data-edge="' + i + '"]');
      if (g) g.classList.add('is-on');
    });
    Object.keys(related).forEach(function (rid) {
      if (nodeEls[rid]) nodeEls[rid].classList.add('is-peer');
    });

    /* 提示语 */
    hint.classList.add('is-hot');
    if (id === BRIDGE.id) {
      hintB.textContent = '贺连善 · 张俊功弟子，熊竹英之师';
    } else if (fromPin) {
      hintB.textContent = '幕布已为' + PEOPLE[id].name + '拉开 · 点击入内，移灯继续寻访';
    } else {
      hintB.textContent = '幕布已启 · 点击走进' + PEOPLE[id].name + '的舞台';
    }
  }

  function clearLit() {
    clearClasses();
    hint.classList.remove('is-hot');
  }

  function refreshLight() {
    if (launching) return;
    var id = focusId || hoverId || pinnedId;
    if (!id) { clearLit(); return; }
    var fromPin = !focusId && !hoverId && !!pinnedId;
    applyLit(id, fromPin);
  }

  function setLensHot(id) {
    lens.classList.toggle('is-hot', !!id);
    lens.classList.toggle('is-bridge', id === BRIDGE.id);
  }

  /* 键盘聚焦人物时，灯也照过去 */
  function focusTorchOn(id) {
    if (!finePointer) return;
    var p = id === BRIDGE.id ? BRIDGE : PEOPLE[id];
    if (!p) return;
    torch.tx = p.x; torch.ty = p.y; torch.tr = TORCH_R; torch.tpower = 1;
    snapTorch();
  }

  /* =========================================================
     首次进入：一束灯光缓慢扫过第一个戏台，主动演示交互方式
     ========================================================= */
  var demoActive = false, demoTimers = [];
  function cancelIntroDemo(resetLight) {
    if (!demoActive) return;
    demoActive = false;
    demoTimers.forEach(clearTimeout);
    demoTimers = [];
    if (resetLight) {
      if (hoverId === 'han-qixiang') {
        hoverId = null;
        if (!focusId) refreshLight();
      }
      torch.tpower = 0; torch.tr = 0.1;
      snapTorch();
      stageInner.style.setProperty('--pmx', '0');
      stageInner.style.setProperty('--pmy', '0');
    }
  }
  function playIntroDemo() {
    if (!finePointer || reducedMotion || isMobileLayout()) return;
    if (pinnedId || focusId) return;
    if ((location.hash || '').replace('#', '')) return;
    /* 从人物页回来或后退回来时，不再自动演示 */
    try {
      if (document.referrer && /\/pages\//.test(document.referrer)) return;
      var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      if (nav && nav.type === 'back_forward') return;
    } catch (e) { /* 忽略旧浏览器 */ }
    try {
      if (sessionStorage.getItem('sb-intro-demo') === '1') return;
      sessionStorage.setItem('sb-intro-demo', '1');
    } catch (e) { /* 无法使用 sessionStorage 时仍演示一次 */ }

    demoActive = true;
    torch.x = 60; torch.y = 300; torch.tx = 60; torch.ty = 300;
    torch.r = 0.1; torch.tr = 0.1; torch.power = 0; torch.tpower = 0;
    applyTorch();

    function step(fn, ms) {
      demoTimers.push(setTimeout(function () { if (demoActive) fn(); }, ms));
    }
    /* 灯从左侧暗处缓缓移向第一个戏台 */
    step(function () {
      torch.tx = 322; torch.ty = 166; torch.tr = TORCH_R; torch.tpower = 1;
    }, 680);
    /* 停留片刻：韩起祥的幕布自动拉开 */
    step(function () {
      hoverId = 'han-qixiang';
      if (!focusId) refreshLight();
    }, 2180);
    /* 演示结束：灯光收回，回到默认引导 */
    step(function () {
      if (!focusId && hoverId === 'han-qixiang') {
        hoverId = null;
        refreshLight();
      }
      torch.tpower = 0; torch.tr = 0.1;
    }, 5680);
    step(function () { demoActive = false; demoTimers = []; }, 6300);
  }

  /* =========================================================
     指针交互
     ========================================================= */
  function nodeAt(clientX, clientY) {
    var el = document.elementFromPoint(clientX, clientY);
    if (!el || !el.closest) return null;
    var n = el.closest('.person, .bridge');
    return n && nodesBox.contains(n) ? n : null;
  }

  function insideStage(clientX, clientY) {
    var rect = stage.getBoundingClientRect();
    return clientX >= rect.left - 26 && clientX <= rect.right + 26 &&
           clientY >= rect.top - 24 && clientY <= rect.bottom + 24;
  }

  window.addEventListener('pointermove', function (e) {
    if (launching) return;
    if (e.pointerType === 'touch') return;
    if (demoActive) cancelIntroDemo(false);

    var inStage = finePointer && insideStage(e.clientX, e.clientY) && !isMobileLayout();

    /* 光圈跟随 */
    if (finePointer) {
      lens.style.transform = 'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0) translate(-50%,-50%)';
      lens.classList.toggle('is-on', inStage);
    }

    if (inStage) {
      var sp = toStage(e.clientX, e.clientY);
      torch.tx = sp.x; torch.ty = sp.y; torch.tr = TORCH_R; torch.tpower = 1;
      snapTorch();

      /* 丝带随鼠标轻微视差漂移（随 pointermove 连续更新，CSS 缓动跟随） */
      var pmx = Math.max(-1, Math.min(1, (sp.x - 600) / 600));
      var pmy = Math.max(-1, Math.min(1, (sp.y - 350) / 350));
      stageInner.style.setProperty('--pmx', pmx.toFixed(3));
      stageInner.style.setProperty('--pmy', pmy.toFixed(3));

      /* 一旦真正移动鼠标，就释放“返回留灯”的固定状态 */
      if (pinnedId && Date.now() - loadingAt > 650) pinnedId = null;

      /* 右侧背景里的灯塔：与人物一样藏在暗处，提灯滑到附近才显现 */
      if (secretEl) {
        var sdx = sp.x - 1118, sdy = sp.y - 234;
        secretEl.classList.toggle('is-near', sdx * sdx + sdy * sdy < 164 * 164);
      }

      var n = nodeAt(e.clientX, e.clientY);
      var id = n ? n.dataset.id : null;
      if (id !== hoverId) {
        hoverId = id;
        if (!focusId) refreshLight();
      }
      setLensHot(id);
    } else {
      torch.tr = 0.1; torch.tpower = 0;
      snapTorch();
      stageInner.style.setProperty('--pmx', '0');
      stageInner.style.setProperty('--pmy', '0');
      if (secretEl) secretEl.classList.remove('is-near');
      if (hoverId) {
        hoverId = null;
        if (!focusId) refreshLight();
      }
      setLensHot(null);
    }
  }, { passive: true });

  document.documentElement.addEventListener('mouseleave', function () {
    torch.tr = 0.1; torch.tpower = 0;
    snapTorch();
    stageInner.style.setProperty('--pmx', '0');
    stageInner.style.setProperty('--pmy', '0');
    lens.classList.remove('is-on', 'is-hot', 'is-bridge');
    if (secretEl) secretEl.classList.remove('is-near');
    hoverId = null;
    if (!focusId) refreshLight();
  });

  /* 用户一旦自己操作，立即停止自动演示 */
  window.addEventListener('pointerdown', function () { cancelIntroDemo(true); }, true);
  document.addEventListener('keydown', function () { cancelIntroDemo(true); }, true);

  /* 触屏：不启用光圈，轻触即进入 */
  window.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'touch' && finePointer) {
      lens.classList.remove('is-on');
    }
  }, { passive: true });

  /* 键盘焦点 */
  Object.keys(nodeEls).forEach(function (id) {
    var el = nodeEls[id];
    el.addEventListener('focus', function () {
      focusId = id;
      refreshLight();
      focusTorchOn(id);
    });
    el.addEventListener('blur', function () {
      if (focusId === id) focusId = null;
      if (!hoverId) refreshLight();
    });
  });

  /* 点击人物 → 幕布合拢 → 进入人物页 */
  Object.keys(nodeEls).forEach(function (id) {
    var el = nodeEls[id];
    if (id === BRIDGE.id) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
        if (launching) return;
        pinnedId = pinnedId === id ? null : id;
        hoverId = null;
        focusId = null;
        refreshLight();
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          el.click();
        }
      });
      return;
    }
    el.addEventListener('click', function (e) {
      if (launching) { e.preventDefault(); return; }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return; // 新标签打开等默认行为
      e.preventDefault();
      launchTo(el, id);
    });
  });

  function launchTo(el, id) {
    launching = true;
    var p = PEOPLE[id];

    focusId = null; hoverId = null; pinnedId = id;
    applyLit(id, false);
    hint.classList.remove('is-hot');
    el.classList.add('is-launching');
    lens.classList.remove('is-on', 'is-hot', 'is-bridge');

    launchName.textContent = p.name;
    launchTag.textContent = p.tag;
    launch.classList.add('is-on');

    var wait = reducedMotion ? 140 : 820;
    setTimeout(function () { window.location.href = p.href; }, wait);
  }

  /* 方向键在人物之间移动焦点 */
  document.addEventListener('keydown', function (e) {
    if (launching) return;
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (isMobileLayout()) return;
    var cur = focusId && focusId !== BRIDGE.id ? focusId : null;
    var idx = cur ? ORDER.indexOf(cur) : (e.key === 'ArrowRight' ? -1 : 0);
    var next = ORDER[(idx + (e.key === 'ArrowRight' ? 1 : -1) + ORDER.length) % ORDER.length];
    if (nodeEls[next]) {
      e.preventDefault();
      nodeEls[next].focus();
    }
  });

  /* 轻触 / 不支持悬停的设备：直接显示全景，节点正常点击 */
  if (!finePointer) {
    veil.style.display = 'none';
    torchGlow.style.display = 'none';
    lens.style.display = 'none';
  }

  /* 从人物页返回：按 hash 留灯 */
  function applyHash() {
    var id = (location.hash || '').replace('#', '');
    if (!id || !PEOPLE[id]) return;
    pinnedId = id;
    hoverId = null; focusId = null;
    refreshLight();
    stageInner.style.setProperty('--pmx', '0');
    stageInner.style.setProperty('--pmy', '0');
    if (finePointer) {
      var p = PEOPLE[id];
      torch.x = p.x; torch.y = p.y; torch.tx = p.x; torch.ty = p.y;
      torch.r = TORCH_R; torch.tr = TORCH_R; torch.power = 1; torch.tpower = 1;
      applyTorch();
    }
  }

  /* 页面从 bfcache 恢复时，重置转场状态 */
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      launching = false;
      launch.classList.remove('is-on');
      Object.keys(nodeEls).forEach(function (k) { nodeEls[k].classList.remove('is-launching'); });
      loadingAt = Date.now();
      applyHash();
    }
  });

  /* =========================================================
     移动端列表
     ========================================================= */
  function buildMobile() {
    var groups = [
      { label: '根 · 师承源流', items: ['han-qixiang'] },
      { label: '承 · 开枝散叶', items: ['zhang-jungong', 'han-yinglian'] },
      { label: '传 · 各擅胜场', items: ['jie-mingsheng', 'he-lianshan'] },
      { label: '续 · 当代新声', items: ['xiong-zhuying'] }
    ];
    var html = '' +
      '<div class="ml-head">' +
        '<p>SHANBEI STORYTELLING · LINEAGE</p>' +
        '<h2>人物总览 · 师承脉络</h2>' +
        '<span>轻触人物，走进他的舞台</span>' +
      '</div>';
    groups.forEach(function (g) {
      html += '<div class="ml-group"><div class="ml-group-title">' + g.label + '</div>';
      g.items.forEach(function (id) {
        if (id === 'he-lianshan') {
          html += '' +
            '<div class="ml-bridge">' +
              '<span class="ml-token" aria-hidden="true"><b>贺</b></span>' +
              '<span class="ml-bridge-txt"><b>贺连善（贺四）</b><span>张俊功弟子 · 熊竹英之师</span></span>' +
            '</div>';
        } else {
          var p = PEOPLE[id];
          html += '' +
            '<a class="ml-card" href="' + p.href + '">' +
              '<span class="ml-num">' + p.no + '</span>' +
              '<span class="ml-thumb"><img src="' + p.cut + '" alt="" /></span>' +
              '<span class="ml-txt"><b>' + p.name + '<i>' + p.years + '</i></b><em>' + p.relation + '</em><span>' + p.tag + '</span></span>' +
              '<span class="ml-go" aria-hidden="true">→</span>' +
            '</a>';
        }
      });
      html += '</div>';
    });
    html += '' +
      '<a class="ml-secret" href="future.html" aria-label="隐藏入口：右侧灯塔——过去与未来">' +
        '<span class="ml-secret-glow" aria-hidden="true"></span>' +
        '<svg class="ml-secret-lh" viewBox="0 0 48 72" aria-hidden="true"><use href="#secretLighthouseIcon"/></svg>' +
        '<span class="ml-secret-txt"><b>过去与未来</b><span>远处，还有一座灯塔 →</span></span>' +
      '</a>';
    $('#mobileList').innerHTML = html;
  }
  buildMobile();

  /* =========================================================
     初始化
     ========================================================= */
  function init() {
    fitStage();
    loadingAt = Date.now();
    applyHash();
    playIntroDemo();
  }

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitStage, 80);
  });
  window.addEventListener('orientationchange', function () {
    setTimeout(fitStage, 200);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { fitStage(); });
  }
  window.addEventListener('load', fitStage);

  init();
})();
