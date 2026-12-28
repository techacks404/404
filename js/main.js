/* HackEr404 - main site script: menu, progress bar, search, copy buttons, GA4, home animations */
(function () {
  var cfg = window.SITE_CONFIG || {};
  var root = document.body.getAttribute('data-root') || '';

  // ---- Google Analytics 4 ----
  if (cfg.gaId && /^G-[A-Z0-9]+$/.test(cfg.gaId)) {
    var g = document.createElement('script');
    g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + cfg.gaId;
    document.head.appendChild(g);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', cfg.gaId);
  }

  // ---- mobile menu ----
  var toggle = document.getElementById('menu-toggle'), menu = document.getElementById('menu');
  if (toggle && menu) toggle.addEventListener('click', function () { menu.classList.toggle('show'); });

  // ---- scroll progress ----
  var bar = document.getElementById('progressbar');
  window.addEventListener('scroll', function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    if (bar && max > 0) bar.style.width = (h.scrollTop / max) * 100 + '%';
  });

  // ---- copy buttons ----
  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.closest('.codebox').querySelector('code').innerText;
      var done = function () { b.textContent = 'Copied!'; setTimeout(function () { b.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { b.textContent = 'Press Ctrl+C'; });
      else b.textContent = 'Press Ctrl+C';
    });
  });

  // ---- search (edit this list when you add pages) ----
  var PAGES = [
    ['Nmap Tutorial 1', 'tools/nmap-tutorial-1.html'], ['Burp Suite 1', 'tools/burp-suite-1.html'], ['SQL Injection', 'tools/sql-injection.html'],
    ['Wireshark', 'tools/wireshark.html'], 
    ['Networking Basics', 'networking/networking-basics.html'], ['Bug Bounty Guide', 'bug-bounty/bug-bounty-guide.html'],
    ['Browser DevTools and Debugging for Beginners', 'web-development/browser-devtools-debugging.html'],
    ['CSS Basics: Selectors, Colors and Text', 'web-development/css-basics.html'],
    ['CSS Box Model, Display and Positioning', 'web-development/css-box-model-layout.html'],
    ['CSS Flexbox Tutorial', 'web-development/css-flexbox.html'],
    ['CSS Grid Tutorial: Build Two-Dimensional Layouts', 'web-development/css-grid.html'],
    ['CSS Variables, Transitions and Animations', 'web-development/css-variables-animations.html'],
    ['Git and GitHub Basics for Web Developers', 'web-development/git-github-basics.html'],
    ['Host a Website Free on GitHub Pages', 'web-development/github-pages-hosting.html'],
    ['How the Web Works: Browser, Server, HTTP and DNS', 'web-development/how-the-web-works.html'],
    ['HTML Basics: Tags, Elements and Page Structure', 'web-development/html-basics.html'],
    ['HTML Forms, Tables, Images and Links', 'web-development/html-forms-tables.html'],
    ['Semantic HTML and Accessibility', 'web-development/html-semantic-accessibility.html'],
    ['Web Development Course for Beginners', 'web-development/index.html'],
    ['JavaScript Async, Promises and the Fetch API', 'web-development/javascript-async-fetch-api.html'],
    ['JavaScript Basics: Variables, Data Types and Logic', 'web-development/javascript-basics.html'],
    ['JavaScript DOM: Select and Change Page Content', 'web-development/javascript-dom.html'],
    ['Modern JavaScript: ES6+ Features and Modules', 'web-development/javascript-es6-modules.html'],
    ['JavaScript Events and Form Handling', 'web-development/javascript-events-forms.html'],
    ['JavaScript Functions, Arrays and Objects', 'web-development/javascript-functions-arrays.html'],
    ['Responsive Web Design and Media Queries', 'web-development/responsive-design.html'],
    ['Web Development Setup: VS Code and Tools', 'web-development/web-dev-setup.html'],
    ['Web Performance and Basic SEO for Beginners', 'web-development/web-performance-seo.html'],
    ['Beginner Web Projects to Build: Six Ideas with Learning Goals', 'web-development/web-projects.html'],
    ['Web Security Basics for Developers', 'web-development/web-security.html'],
    ['Hidden Termux Tricks and Shortcuts', 'termux/hidden-termux-tricks.html'],
    ['Termux:API: Battery, Notifications, Clipboard and More', 'termux/termux-api.html'],
    ['Back Up and Restore Termux', 'termux/termux-backup-restore.html'],
    ['Termux Basic Commands for Beginners', 'termux/termux-basic-commands.html'],
    ['Customize Termux: Prompt, Colors, Fonts, Extra Keys', 'termux/termux-customization.html'],
    ['Nano, Vim and Micro: Editing Files in Termux', 'termux/termux-editors.html'],
    ['Termux First Setup: Update and Mirrors', 'termux/termux-first-setup.html'],
    ['Git and GitHub from Termux', 'termux/termux-git-github.html'],
    ['Install Termux the Right Way (F-Droid)', 'termux/termux-install-fdroid.html'],
    ['Node.js in Termux', 'termux/termux-nodejs-setup.html'],
    ['pkg and apt: Install and Manage Packages', 'termux/termux-pkg-package-manager.html'],
    ['Run Debian or Ubuntu in Termux with proot-distro', 'termux/termux-proot-distro.html'],
    ['Python in Termux: Setup, pip and Virtualenv', 'termux/termux-python-setup.html'],
    ['Termux Safety: Permissions, Privacy and Legal Use', 'termux/termux-security-privacy.html'],
    ['Shell Scripts and Aliases in Termux', 'termux/termux-shell-scripting.html'],
    ['SSH in Termux: Connect and Use Keys', 'termux/termux-ssh-setup.html'],
    ['Termux Storage Access and File Management', 'termux/termux-storage-access.html'],
    ['tmux and Multitasking in Termux', 'termux/termux-tmux-multitasking.html'],
    ['Termux Troubleshooting: Common Errors Fixed', 'termux/termux-troubleshooting.html'],
    ['Host a Local Web Server from Termux', 'termux/termux-web-server.html'],
    ['About', 'about.html'], ['Privacy Policy', 'privacy-policy.html']
  ];
  var input = document.getElementById('searchInput'), box = document.getElementById('searchResults');
  if (input && box) {
    input.addEventListener('input', function () {
      var q = input.value.trim().toLowerCase(); box.innerHTML = '';
      if (!q) { box.style.display = 'none'; return; }
      var hits = PAGES.filter(function (p) { return p[0].toLowerCase().indexOf(q) !== -1; }).slice(0, 8);
      if (!hits.length) box.innerHTML = '<li class="empty">No results found</li>';
      hits.forEach(function (p) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = root + p[1]; a.textContent = p[0]; li.appendChild(a); box.appendChild(li);
      });
      box.style.display = 'block';
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search-box')) box.style.display = 'none'; });
  }

  // ---- home page: typewriter + terminal ----
  var tw = document.getElementById('typewriter');
  if (tw) {
    var text = 'Where Hacking Reveals The Real Internet', i = 0;
    (function t() { if (i < text.length) { tw.textContent += text.charAt(i++); setTimeout(t, 70); } })();
  }
  var term = document.getElementById('term');
  if (term) {
    var lines = [
      '<span class="p">$</span> nmap -sV -T4 192.168.1.10',
      '<span class="m">Starting Nmap scan...</span>',
      '<span class="o">22/tcp</span>  open  ssh     OpenSSH 8.9',
      '<span class="o">80/tcp</span>  open  http    nginx 1.24',
      '<span class="w">443/tcp</span> open  https   nginx 1.24',
      '<span class="m">Scan complete: 1 host up</span>',
      '<span class="p">$</span> learn --next burp-suite<span class="w"> _</span>'
    ], n = 0;
    (function add() { if (n >= lines.length) return; term.innerHTML += lines[n++] + '<br>'; setTimeout(add, 700); })();
  }
})();

/* ---- Smartlink on "Next page" and "Print / PDF" buttons (max once per 90 s) ---- */
(function () {
  var URL_ = 'https://araplhn.org/4/9e72c401a9c1a81746c6f95eb9e5a0aa', last = 0;
  var SEL = '.prevnext a.r, #csprint, .reader-bar button';
  document.addEventListener('click', function (e) {
    if (!e.isTrusted) return;
    var t = e.target.closest && e.target.closest(SEL);
    if (!t) return;
    if (t.matches('.reader-bar button') && !/print|pdf/i.test(t.textContent)) return;
    var now = Date.now();
    if (now - last < 90000) return;
    last = now;
    try { window.open(URL_, '_blank', 'noopener'); } catch (x) {}
  }, true);
})();
