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
    ['Hacking Tools (all)', 'tools/index.html'],
    ['Kali Linux Commands 1', 'tools/kali-commands-1.html'], ['Kali Linux Commands 2', 'tools/kali-commands-2.html'],
    ['Nmap Tutorial 1', 'tools/nmap-tutorial-1.html'], ['Nmap Tutorial 2', 'tools/nmap-tutorial-2.html'],
    ['Burp Suite 1', 'tools/burp-suite-1.html'], ['Burp Suite 2', 'tools/burp-suite-2.html'],
    ['SQL Injection', 'tools/sql-injection.html'],
    ['Metasploit 1', 'tools/metasploit-1.html'], ['Metasploit 2', 'tools/metasploit-2.html'],
    ['Wireshark', 'tools/wireshark.html'], ['Termux Tricks', 'termux/hidden-termux-tricks.html'],
    ['Networking Basics', 'networking/networking-basics.html'], ['Bug Bounty Guide', 'bug-bounty/bug-bounty-guide.html'],
    ['Web Development (course)', 'web-development/index.html'], ['HTML Tutorial', 'web-development/html.html'],
    ['CSS Tutorial', 'web-development/css.html'], ['Responsive Design', 'web-development/responsive.html'],
    ['JavaScript Tutorial', 'web-development/javascript.html'], ['Git and GitHub', 'web-development/git.html'],
    ['React Tutorial', 'web-development/react.html'], ['Node.js and Express', 'web-development/nodejs.html'],
    ['Databases SQL MongoDB', 'web-development/databases.html'], ['APIs and Authentication', 'web-development/apis.html'],
    ['Web Security Basics', 'web-development/web-security.html'], ['Deployment and Hosting', 'web-development/deployment.html'],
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
