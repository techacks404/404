/* HackEr404 reader features: theme toggle, progress tracker, quiz, subscribe box, copy-all, print */
(function () {
  'use strict';
  var TELEGRAM_URL = '';            // put your Telegram channel link here, e.g. 'https://t.me/yourchannel'
  var EMAIL = 'helpteamhacker404@gmail.com';
  var KALIL = ['kali-linux-introduction','kali-linux-documentation','install-kali-linux-desktop','install-kali-linux-macos','install-kali-linux-android','kali-linux-virtual-machines','kali-linux-wsl','kali-win-kex','kali-linux-bare-metal','kali-linux-usb-live-persistence','kali-linux-cloud','kali-linux-containers-docker','kali-linux-arm-raspberry-pi','kali-linux-mobile','kali-nethunter','kali-linux-tools-list','kali-linux-basic-commands','kali-linux-intermediate-commands','kali-linux-pro-commands','kali-linux-tools-installation'];
  var NETL = ["fundamental-concepts", "role-of-computer", "computer-system", "hardware-and-software", "analog-and-digital", "types-of-computer", "generations-of-computer", "operating-system", "programming-languages", "software-programming", "algorithm-flowchart", "computer-applications", "windows-desktop-elements", "computer-multimedia", "data-processing", "internet", "computer-networking", "networking-terminology", "extranet", "mobile-computer", "electronic-commerce", "computer-security", "computer-threats", "computer-virus", "computer-related-jobs", "computer-science-development", "computer-science-innovators", "computer-science-abbreviations", "quick-guide", "useful-resources", "online-quiz", "online-test", "discussions"];
  var BBL = ["bb-networking-linux", "bb-web-basics", "bb-security-concepts", "bb-safe-labs", "bb-proxy-mastery", "bb-idor-access-control", "bb-xss", "bb-ssrf", "bb-sql-injection", "bb-auth-bypass", "bb-recon-attack-surface", "bb-automation-scripting", "bb-choosing-programs", "bb-business-logic", "bb-writing-reports", "bb-legal-scope-ethics", "bb-specialization"];
  var WEBL = ["how-the-web-works", "web-dev-setup", "html-basics", "html-forms-tables", "html-semantic-accessibility", "css-basics", "css-box-model-layout", "css-flexbox", "css-grid", "responsive-design", "css-variables-animations", "javascript-basics", "javascript-functions-arrays", "javascript-dom", "javascript-events-forms", "javascript-async-fetch-api", "javascript-es6-modules", "git-github-basics", "github-pages-hosting", "browser-devtools-debugging", "web-security", "web-performance-seo", "web-projects"];
  var TXL = ["termux-install-fdroid", "termux-first-setup", "termux-basic-commands", "termux-storage-access", "termux-pkg-package-manager", "termux-python-setup", "termux-nodejs-setup", "termux-git-github", "termux-editors", "termux-ssh-setup", "termux-tmux-multitasking", "termux-proot-distro", "termux-customization", "termux-shell-scripting", "termux-api", "termux-web-server", "hidden-termux-tricks", "termux-backup-restore", "termux-troubleshooting", "termux-security-privacy"];
  var LESSONS = /\/web-development\//.test(location.pathname) ? WEBL : /\/termux\//.test(location.pathname) ? TXL : /\/networking\//.test(location.pathname) ? NETL : /\/bug-bounty\//.test(location.pathname) ? BBL : KALIL;
  var KEY = 'h404_done', TKEY = 'h404_theme', QKEY = 'h404_quiz';

  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function slugOf(h) { var m = (h || location.pathname).match(/([^\/]+?)(?:\.html)?(?:[#?].*)?$/); return m ? m[1] : ''; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- theme ---------- */
  function applyTheme(t) { document.documentElement.setAttribute('data-theme', t); }
  var theme = get(TKEY, null) || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  applyTheme(theme);
  var nav = document.querySelector('.nav-inner');
  if (nav) {
    var tb = el('button', 'theme-toggle', theme === 'light' ? '&#127769;' : '&#9728;&#65039;');
    tb.type = 'button'; tb.setAttribute('aria-label', 'Toggle dark or light theme'); tb.title = 'Dark / light';
    tb.addEventListener('click', function () {
      theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(theme); set(TKEY, theme); tb.innerHTML = theme === 'light' ? '&#127769;' : '&#9728;&#65039;';
    });
    var mt = nav.querySelector('.menu-toggle'); nav.insertBefore(tb, mt || null);
  }

  /* ---------- progress ---------- */
  var done = get(KEY, []);
  function isDone(s) { return done.indexOf(s) > -1; }
  function tick() {
    document.querySelectorAll('.kside a, .pill, .road-item a, .services a.more').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      if (/^https?:/.test(href)) return;
      var s = slugOf(href.split('#')[0]);
      a.classList.toggle('is-done', isDone(s) && LESSONS.indexOf(s) > -1);
    });
  }
  function pct() { var n = LESSONS.filter(isDone).length; return { n: n, p: Math.round(n * 100 / LESSONS.length) }; }

  var art = document.querySelector('article.article[data-lesson]');
  var slug = art ? art.getAttribute('data-lesson') : slugOf();

  /* hub progress card */
  if (slug === 'kali-linux-tut-home' || slug === 'networking-basics' || slug === 'bug-bounty-guide' || (slug === 'index' && /web-development/.test(location.pathname)) || slug === 'termuxtricks1') {
    var anchor = document.getElementById('roadmap');
    if (anchor) {
      var card = el('div', 'progress-card', '');
      anchor.parentNode.insertBefore(card, anchor);
      var render = function () {
        var r = pct();
        card.innerHTML = '<div><strong>Your progress</strong><span>' + r.n + ' of ' + LESSONS.length + ' lessons done</span></div><div class="pbar"><i style="width:' + r.p + '%"></i></div><button type="button" class="btn btn-sm" id="resetProg">Reset</button>';
        card.querySelector('#resetProg').onclick = function () { if (confirm('Reset your saved progress in this browser?')) { done = []; set(KEY, done); render(); tick(); } };
      };
      render(); card._render = render;
    }
  }

  if (art) {
    var head = art.querySelector('.art-head');
    var bar = el('div', 'reader-bar', '');
    var isLesson = LESSONS.indexOf(slug) > -1;
    var doneBtn = null;
    if (isLesson) {
      doneBtn = el('button', 'btn btn-sm rb-done', ''); doneBtn.type = 'button';
      var upd = function () { doneBtn.innerHTML = isDone(slug) ? '&#10003; Completed' : 'Mark as done'; doneBtn.classList.toggle('on', isDone(slug)); };
      doneBtn.addEventListener('click', function () {
        if (isDone(slug)) done = done.filter(function (x) { return x !== slug; }); else done.push(slug);
        set(KEY, done); upd(); tick(); var r = pct(); var lab = bar.querySelector('.rb-prog'); if (lab) lab.textContent = r.n + '/' + LESSONS.length + ' done';
      });
      upd(); bar.appendChild(doneBtn);
      var r0 = pct(); bar.appendChild(el('span', 'rb-prog', r0.n + '/' + LESSONS.length + ' done'));
    }
    if (art.querySelector('.codebox')) {
      var ca = el('button', 'btn btn-sm', 'Copy all commands'); ca.type = 'button';
      ca.addEventListener('click', function () {
        var t = Array.prototype.map.call(art.querySelectorAll('.codebox code'), function (c) { return c.textContent; }).join('\n\n');
        if (navigator.clipboard) navigator.clipboard.writeText(t);
        ca.textContent = 'Copied!'; setTimeout(function () { ca.textContent = 'Copy all commands'; }, 1300);
      });
      bar.appendChild(ca);
    }
    var pr = el('button', 'btn btn-sm', 'Print / PDF'); pr.type = 'button'; pr.addEventListener('click', function () { window.print(); });
    bar.appendChild(pr);
    if (head) head.parentNode.insertBefore(bar, head.nextSibling);

    var pn = art.querySelector('.prevnext');

    /* quiz */
    var data = window.H404_QUIZ && window.H404_QUIZ[slug];
    if (data && data.length) {
      var box = el('section', 'quiz', '<h2>Quick quiz</h2><p class="q-sub">Test yourself: ' + data.length + ' questions. Your score is saved only in this browser.</p>');
      var score = 0, answered = 0;
      var result = el('div', 'q-result', '');
      data.forEach(function (it, qi) {
        var qd = el('div', 'q-item', '<p class="q-text"><b>' + (qi + 1) + '.</b> ' + it.q + '</p>');
        var ops = el('div', 'q-opts', '');
        var fb = el('p', 'q-fb', '');
        it.o.forEach(function (o, oi) {
          var b = el('button', 'q-opt', ''); b.type = 'button'; b.textContent = o;
          b.addEventListener('click', function () {
            if (qd.dataset.a) return; qd.dataset.a = '1'; answered++;
            var ok = oi === it.a; if (ok) score++;
            b.classList.add(ok ? 'ok' : 'bad');
            if (!ok) ops.children[it.a].classList.add('ok');
            fb.textContent = (ok ? 'Correct. ' : 'Not quite. ') + it.e;
            if (answered === data.length) {
              result.innerHTML = '<strong>Score: ' + score + ' / ' + data.length + '</strong> ' + (score === data.length ? '&#127881; Perfect!' : 'Review the lesson and try again.') + ' <button type="button" class="btn btn-sm" id="qretry">Retry</button>';
              var qs = get(QKEY, {}); qs[slug] = score; set(QKEY, qs);
              result.querySelector('#qretry').onclick = function () { location.hash = ''; location.reload(); };
            }
          });
          ops.appendChild(b);
        });
        qd.appendChild(ops); qd.appendChild(fb); box.appendChild(qd);
      });
      box.appendChild(result);
      if (pn) pn.parentNode.insertBefore(box, pn); else art.appendChild(box);
    }

    /* subscribe box */
    var sub = el('section', 'subscribe', '<h3>Get new tutorials</h3><p>Want a Telugu or English guide on a specific tool? Follow us or send a request. No spam.</p><div class="sub-btns"><a class="btn btn-primary btn-sm" href="mailto:' + EMAIL + '?subject=Subscribe%20me%20to%20HackEr404%20updates&body=Please%20add%20me%20to%20the%20update%20list.">Email updates</a>' + (TELEGRAM_URL ? '<a class="btn btn-sm" href="' + TELEGRAM_URL + '" target="_blank" rel="noopener">Telegram</a>' : '') + '<a class="btn btn-sm" href="https://instagram.com/hacker404.com__" target="_blank" rel="noopener">Instagram</a></div>');
    if (pn) pn.parentNode.insertBefore(sub, pn); else art.appendChild(sub);
  }
  tick();
})();
