/* HackEr404 - Centralized Search Box Data & Logic */
(function () {
  var SEARCH_DATA = [
    {
      title: "Kali Linux Cheat Sheet (A-Z)",
      url: "tools/kali-linux-commands/kali-linux-cheat-sheet.html",
      description: "Kali Linux Cheat Sheet (A-Z) - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","kali linux cheat sheet (a-z)"]
    },
    {
      title: "Kali Not Booting: Fixes",
      url: "tools/kali-linux-commands/kali-linux-not-booting-fix.html",
      description: "Kali Not Booting: Fixes - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","kali not booting: fixes"]
    },
    {
      title: "Wi-Fi Adapter Not Detected",
      url: "tools/kali-linux-commands/kali-wifi-adapter-not-detected.html",
      description: "Wi-Fi Adapter Not Detected - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","wi-fi adapter not detected"]
    },
    {
      title: "apt update Errors: Fixes",
      url: "tools/kali-linux-commands/apt-update-errors-kali.html",
      description: "apt update Errors: Fixes - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","apt update errors: fixes"]
    },
    {
      title: "Kali Root Password (Reset)",
      url: "tools/kali-linux-commands/kali-linux-root-password.html",
      description: "Kali Root Password (Reset) - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","kali root password (reset)"]
    },
    {
      title: "Kali Default Password",
      url: "tools/kali-linux-commands/kali-linux-default-password.html",
      description: "Kali Default Password - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","kali default password"]
    },
    {
      title: "Kali vs Parrot vs Ubuntu",
      url: "tools/kali-linux-commands/kali-vs-parrot-vs-ubuntu.html",
      description: "Kali vs Parrot vs Ubuntu - HackEr404 guide.",
      date: "2026-12-20",
      category: "Kali Linux",
      tags: ["kali linux","kali vs parrot vs ubuntu"]
    },
    {
      title: "Nmap Tutorial",
      url: "tools/nmap-tutorial-1.html",
      description: "Nmap Tutorial - HackEr404 guide.",
      date: "2026-12-20",
      category: "Tools",
      tags: ["kali linux","nmap tutorial"]
    },
    {
      title: "Wireshark Tutorial",
      url: "tools/wireshark.html",
      description: "Wireshark Tutorial - HackEr404 guide.",
      date: "2026-12-20",
      category: "Tools",
      tags: ["kali linux","wireshark tutorial"]
    },
    {
      title: "Burp Suite Tutorial",
      url: "tools/burp-suite-1.html",
      description: "Burp Suite Tutorial - HackEr404 guide.",
      date: "2026-12-20",
      category: "Tools",
      tags: ["kali linux","burp suite tutorial"]
    },
    {
      title: "SQL Injection + sqlmap",
      url: "tools/sql-injection.html",
      description: "SQL Injection + sqlmap - HackEr404 guide.",
      date: "2026-12-20",
      category: "Tools",
      tags: ["kali linux","sql injection + sqlmap"]
    },
    {
      title: "తెలుగు హోమ్",
      url: "te/index.html",
      description: "తెలుగు హోమ్ - HackEr404 guide.",
      date: "2026-12-20",
      category: "Telugu",
      tags: ["kali linux","తెలుగు హోమ్"]
    },
    {
      title: "Kali Linux అంటే ఏమిటి?",
      url: "te/kali-linux-telugu-intro.html",
      description: "Kali Linux అంటే ఏమిటి? - HackEr404 guide.",
      date: "2026-12-20",
      category: "Telugu",
      tags: ["kali linux","kali linux అంటే ఏమిటి?"]
    },
    {
      title: "Kali Linux ఇన్‌స్టాల్ ఎలా?",
      url: "te/install-kali-linux-telugu.html",
      description: "Kali Linux ఇన్‌స్టాల్ ఎలా? - HackEr404 guide.",
      date: "2026-12-20",
      category: "Telugu",
      tags: ["kali linux","kali linux ఇన్‌స్టాల్ ఎలా?"]
    },
    {
      title: "Basic Commands తెలుగులో",
      url: "te/kali-linux-basic-commands-telugu.html",
      description: "Basic Commands తెలుగులో - HackEr404 guide.",
      date: "2026-12-20",
      category: "Telugu",
      tags: ["kali linux","basic commands తెలుగులో"]
    },
    {
      title: "Nmap Tutorial 1",
      url: "tools/nmaptut1.html",
      description: "Scan networks, discover open ports and services step by step.",
      date: "2025-11-10",
      category: "Networking",
      tags: ["nmap", "scanning", "ports", "network", "tools"]
    },
    {
      title: "Nmap Tutorial 2",
      url: "tools/nmaptut2.html",
      description: "Advanced Nmap flags, OS detection and service version scanning.",
      date: "2025-11-15",
      category: "Networking",
      tags: ["nmap", "scanning", "recon", "tools"]
    },
    {
      title: "SQL Injection Tutorial",
      url: "tools/sqltut01.html",
      description: "Learn how SQL injection works and how to secure web databases.",
      date: "2025-11-20",
      category: "Tools",
      tags: ["sql", "sqli", "sqlmap", "web", "database"]
    },
    {
      title: "Burp Suite Basics",
      url: "tools/burpsuitetut01.html",
      description: "Intercept and analyse web traffic using Burp Suite proxy.",
      date: "2025-11-25",
      category: "Tools",
      tags: ["burp", "proxy", "web", "intercept", "tools"]
    },
    {
      title: "Burp Suite Tutorial 2",
      url: "tools/burpsuitetut2.html",
      description: "Repeater, Intruder and testing web requests safely in labs.",
      date: "2025-12-01",
      category: "Tools",
      tags: ["burp", "repeater", "intruder", "web", "tools"]
    },
    {
      title: "Metasploit Tutorial",
      url: "tools/metatut1.html",
      description: "Basics of Metasploit framework for authorised lab testing.",
      date: "2025-12-05",
      category: "Tools",
      tags: ["metasploit", "msfconsole", "lab", "tools"]
    },
    {
      title: "Wireshark Tutorial",
      url: "tools/wiretut1.html",
      description: "Capture and inspect network packets with Wireshark.",
      date: "2025-12-08",
      category: "Networking",
      tags: ["wireshark", "packets", "sniffing", "network", "tools"]
    },
    {
      title: "Kali Linux Commands",
      url: "tools/kalicomds.html",
      description: "100+ essential Linux commands for beginners and learners.",
      date: "2025-12-10",
      category: "Kali Linux",
      tags: ["kali", "linux", "commands", "terminal", "bash"]
    },
    {
      title: "Termux Tricks",
      url: "termux/termuxtricks1.html",
      description: "Turn your Android phone into a safe learning lab without root.",
      date: "2025-12-12",
      category: "Termux",
      tags: ["termux", "android", "mobile", "linux", "tricks"]
    },
    {
      title: "Bug Bounty Tutorial",
      url: "bugbountytut1.html",
      description: "Beginner walkthrough to find bugs and submit your first report.",
      date: "2025-12-14",
      category: "Bug Bounty",
      tags: ["bug bounty", "report", "xss", "recon", "web"]
    },
    {
      title: "Networking Basics",
      url: "networking/networking1.html",
      description: "Core networking concepts every security learner should know.",
      date: "2025-12-16",
      category: "Networking",
      tags: ["networking", "ip", "tcp", "udp", "ports"]
    },
    {
      title: "Frontend Web Development",
      url: "myfrontend/frontend.html",
      description: "Build responsive websites using HTML, CSS and JavaScript.",
      date: "2025-12-18",
      category: "Web Dev",
      tags: ["html", "css", "javascript", "frontend", "web"]
    },
    {
      title: "All Hacking Tools",
      url: "tools/tools.html",
      description: "Complete list of security and learning tools covered on HackEr404.",
      date: "2025-12-19",
      category: "Tools",
      tags: ["tools", "nmap", "burp", "sqlmap", "wireshark", "metasploit"]
    }
  ];

  // Auto-detect base path so links work from subfolders (tools/, networking/, etc.)
  var basePath = document.body.getAttribute("data-root") || "";

  var input = document.getElementById("searchInput");
  var box = document.getElementById("searchResults");
  if (!input || !box) return;

  function renderResults(query) {
    box.innerHTML = "";
    if (!query) {
      box.style.display = "none";
      return;
    }

    var hits = SEARCH_DATA.filter(function (item) {
      var haystack = [
        item.title,
        item.description,
        item.category,
        item.date,
        (item.tags || []).join(" ")
      ].join(" ").toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    if (!hits.length) {
      box.innerHTML = '<li class="empty">No results found</li>';
      box.style.display = "block";
      return;
    }

    hits.forEach(function (item) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = basePath + item.url;
      a.innerHTML =
        '<div style="font-weight:600;color:#fff;">' + item.title + '</div>' +
        '<div style="font-size:12px;color:#94a3b8;margin-top:2px;">' + item.description + '</div>' +
        '<div style="font-size:11px;color:#23e5d2;margin-top:4px;">' + item.category + ' &bull; ' + item.date + '</div>';
      li.appendChild(a);
      box.appendChild(li);
    });

    box.style.display = "block";
  }

  input.addEventListener("input", function () {
    renderResults(input.value.trim().toLowerCase());
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".search-box")) {
      box.style.display = "none";
    }
  });
})();
