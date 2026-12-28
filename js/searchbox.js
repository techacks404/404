/* HackEr404 - Centralized Search Box Data & Logic */
(function () {
  var SEARCH_DATA = [
    {
      title: "Basics of Computer Science and Networking",
      url: "networking/networking-basics.html",
      description: "Basics of Computer Science and Networking - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "basics of computer science and networking"]
    },
    {
      title: "Bug Bounty Roadmap for Beginners",
      url: "bug-bounty/bug-bounty-guide.html",
      description: "Bug Bounty Roadmap for Beginners - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "bug bounty roadmap for beginners"]
    },
    {
      title: "Web Development Course for Beginners",
      url: "web-development/index.html",
      description: "Web Development Course for Beginners - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "web development course for beginners"]
    },
    {
      title: "Termux Tutorial: Complete Beginner Course",
      url: "termux/hidden-termux-tricks.html",
      description: "Termux Tutorial: Complete Beginner Course - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux tutorial: complete beginner course"]
    },
    {
      title: "How the Web Works: Browser, Server, HTTP",
      url: "web-development/how-the-web-works.html",
      description: "How the Web Works: Browser, Server, HTTP - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "how the web works: browser, server, http"]
    },
    {
      title: "Web Development Setup: VS Code and Tools",
      url: "web-development/web-dev-setup.html",
      description: "Web Development Setup: VS Code and Tools - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "web development setup: vs code and tools"]
    },
    {
      title: "HTML Basics: Tags, Elements and Page Structure",
      url: "web-development/html-basics.html",
      description: "HTML Basics: Tags, Elements and Page Structure - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "html basics: tags, elements and page structure"]
    },
    {
      title: "HTML Forms, Tables, Images and Links",
      url: "web-development/html-forms-tables.html",
      description: "HTML Forms, Tables, Images and Links - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "html forms, tables, images and links"]
    },
    {
      title: "Semantic HTML and Accessibility",
      url: "web-development/html-semantic-accessibility.html",
      description: "Semantic HTML and Accessibility - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "semantic html and accessibility"]
    },
    {
      title: "CSS Basics: Selectors, Colors and Text",
      url: "web-development/css-basics.html",
      description: "CSS Basics: Selectors, Colors and Text - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "css basics: selectors, colors and text"]
    },
    {
      title: "CSS Box Model, Display and Positioning",
      url: "web-development/css-box-model-layout.html",
      description: "CSS Box Model, Display and Positioning - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "css box model, display and positioning"]
    },
    {
      title: "CSS Flexbox Tutorial",
      url: "web-development/css-flexbox.html",
      description: "CSS Flexbox Tutorial - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "css flexbox tutorial"]
    },
    {
      title: "CSS Grid Tutorial",
      url: "web-development/css-grid.html",
      description: "CSS Grid Tutorial - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "css grid tutorial"]
    },
    {
      title: "Responsive Web Design and Media Queries",
      url: "web-development/responsive-design.html",
      description: "Responsive Web Design and Media Queries - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "responsive web design and media queries"]
    },
    {
      title: "CSS Variables, Transitions and Animations",
      url: "web-development/css-variables-animations.html",
      description: "CSS Variables, Transitions and Animations - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "css variables, transitions and animations"]
    },
    {
      title: "JavaScript Basics: Variables, Types and Logic",
      url: "web-development/javascript-basics.html",
      description: "JavaScript Basics: Variables, Types and Logic - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "javascript basics: variables, types and logic"]
    },
    {
      title: "JavaScript Functions, Arrays and Objects",
      url: "web-development/javascript-functions-arrays.html",
      description: "JavaScript Functions, Arrays and Objects - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "javascript functions, arrays and objects"]
    },
    {
      title: "JavaScript DOM: Select and Change Page Content",
      url: "web-development/javascript-dom.html",
      description: "JavaScript DOM: Select and Change Page Content - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "javascript dom: select and change page content"]
    },
    {
      title: "JavaScript Events and Form Handling",
      url: "web-development/javascript-events-forms.html",
      description: "JavaScript Events and Form Handling - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "javascript events and form handling"]
    },
    {
      title: "JavaScript Async, Promises and the Fetch API",
      url: "web-development/javascript-async-fetch-api.html",
      description: "JavaScript Async, Promises and the Fetch API - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "javascript async, promises and the fetch api"]
    },
    {
      title: "Modern JavaScript: ES6+ and Modules",
      url: "web-development/javascript-es6-modules.html",
      description: "Modern JavaScript: ES6+ and Modules - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "modern javascript: es6+ and modules"]
    },
    {
      title: "Git and GitHub Basics",
      url: "web-development/git-github-basics.html",
      description: "Git and GitHub Basics - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "git and github basics"]
    },
    {
      title: "Host a Website Free on GitHub Pages",
      url: "web-development/github-pages-hosting.html",
      description: "Host a Website Free on GitHub Pages - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "host a website free on github pages"]
    },
    {
      title: "Browser DevTools and Debugging",
      url: "web-development/browser-devtools-debugging.html",
      description: "Browser DevTools and Debugging - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "browser devtools and debugging"]
    },
    {
      title: "Web Security Basics for Developers",
      url: "web-development/web-security.html",
      description: "Web Security Basics for Developers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "web security basics for developers"]
    },
    {
      title: "Web Performance and Basic SEO",
      url: "web-development/web-performance-seo.html",
      description: "Web Performance and Basic SEO - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "web performance and basic seo"]
    },
    {
      title: "Beginner Web Projects to Build",
      url: "web-development/web-projects.html",
      description: "Beginner Web Projects to Build - HackEr404 guide.",
      date: "2026-12-20",
      category: "Web Development",
      tags: ["web development", "beginner web projects to build"]
    },
    {
      title: "Install Termux the Right Way (F-Droid)",
      url: "termux/termux-install-fdroid.html",
      description: "Install Termux the Right Way (F-Droid) - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "install termux the right way (f-droid)"]
    },
    {
      title: "Termux First Setup: Update and Mirrors",
      url: "termux/termux-first-setup.html",
      description: "Termux First Setup: Update and Mirrors - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux first setup: update and mirrors"]
    },
    {
      title: "Termux Basic Commands for Beginners",
      url: "termux/termux-basic-commands.html",
      description: "Termux Basic Commands for Beginners - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux basic commands for beginners"]
    },
    {
      title: "Termux Storage Access and File Management",
      url: "termux/termux-storage-access.html",
      description: "Termux Storage Access and File Management - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux storage access and file management"]
    },
    {
      title: "pkg and apt: Install and Manage Packages",
      url: "termux/termux-pkg-package-manager.html",
      description: "pkg and apt: Install and Manage Packages - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "pkg and apt: install and manage packages"]
    },
    {
      title: "Python in Termux: Setup, pip and Virtualenv",
      url: "termux/termux-python-setup.html",
      description: "Python in Termux: Setup, pip and Virtualenv - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "python in termux: setup, pip and virtualenv"]
    },
    {
      title: "Python for Ethical Hackers: Roadmap and Lab Setup",
      url: "python/python-for-hackers-roadmap.html",
      description: "Python for Ethical Hackers: Roadmap and Lab Setup - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "roadmap", "setup", "learning path"]
    },
    {
      title: "Python Basics for Security: Variables, Loops, Functions and Errors",
      url: "python/python-basics-for-security.html",
      description: "Python Basics for Security: Variables, Loops, Functions and Errors - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "basics", "variables", "loops", "functions"]
    },
    {
      title: "Python Files, JSON and Web Requests for Security Scripts",
      url: "python/python-files-json-requests.html",
      description: "Python Files, JSON and Web Requests for Security Scripts - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "files", "json", "csv", "requests", "http headers"]
    },
    {
      title: "Python Sockets and Subprocess: TCP, UDP and Safe Command Execution",
      url: "python/python-sockets-subprocess.html",
      description: "Python Sockets and Subprocess: TCP, UDP and Safe Command Execution - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "sockets", "tcp", "udp", "subprocess"]
    },
    {
      title: "Python Port Scanner and File Hash Checker",
      url: "python/python-port-scanner-hash-checker.html",
      description: "Python Port Scanner and File Hash Checker - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "port scanner", "hash checker"]
    },
    {
      title: "Python Log Parser and API Wrapper",
      url: "python/python-log-parser-api-wrapper.html",
      description: "Python Log Parser and API Wrapper - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "log parser", "api wrapper"]
    },
    {
      title: "Python Lab Mini Projects: Password Checker, Salted Hashing, IOC Extractor, Duplicate Finder",
      url: "python/python-lab-mini-projects.html",
      description: "Python Lab Mini Projects: Password Checker, Salted Hashing, IOC Extractor, Duplicate Finder - HackEr404 Python for Security guide.",
      date: "2026-12-27",
      category: "Python",
      tags: ["python", "mini projects", "password checker", "ioc", "duplicate finder"]
    },
    {
      title: "Node.js in Termux",
      url: "termux/termux-nodejs-setup.html",
      description: "Node.js in Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "node.js in termux"]
    },
    {
      title: "Git and GitHub from Termux",
      url: "termux/termux-git-github.html",
      description: "Git and GitHub from Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "git and github from termux"]
    },
    {
      title: "Nano, Vim and Micro: Editing Files in Termux",
      url: "termux/termux-editors.html",
      description: "Nano, Vim and Micro: Editing Files in Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "nano, vim and micro: editing files in termux"]
    },
    {
      title: "SSH in Termux: Connect and Use Keys",
      url: "termux/termux-ssh-setup.html",
      description: "SSH in Termux: Connect and Use Keys - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "ssh in termux: connect and use keys"]
    },
    {
      title: "tmux and Multitasking in Termux",
      url: "termux/termux-tmux-multitasking.html",
      description: "tmux and Multitasking in Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "tmux and multitasking in termux"]
    },
    {
      title: "Run Debian or Ubuntu in Termux with proot-distro",
      url: "termux/termux-proot-distro.html",
      description: "Run Debian or Ubuntu in Termux with proot-distro - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "run debian or ubuntu in termux with proot-distro"]
    },
    {
      title: "Customize Termux: Prompt, Colors, Fonts, Extra Keys",
      url: "termux/termux-customization.html",
      description: "Customize Termux: Prompt, Colors, Fonts, Extra Keys - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "customize termux: prompt, colors, fonts, extra keys"]
    },
    {
      title: "Shell Scripts and Aliases in Termux",
      url: "termux/termux-shell-scripting.html",
      description: "Shell Scripts and Aliases in Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "shell scripts and aliases in termux"]
    },
    {
      title: "Termux:API: Battery, Notifications, Clipboard and More",
      url: "termux/termux-api.html",
      description: "Termux:API: Battery, Notifications, Clipboard and More - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux:api: battery, notifications, clipboard and more"]
    },
    {
      title: "Host a Local Web Server from Termux",
      url: "termux/termux-web-server.html",
      description: "Host a Local Web Server from Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "host a local web server from termux"]
    },
    {
      title: "Hidden Termux Tricks and Shortcuts",
      url: "termux/hidden-termux-tricks.html",
      description: "Hidden Termux Tricks and Shortcuts - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "hidden termux tricks and shortcuts"]
    },
    {
      title: "Back Up and Restore Termux",
      url: "termux/termux-backup-restore.html",
      description: "Back Up and Restore Termux - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "back up and restore termux"]
    },
    {
      title: "Termux Troubleshooting: Common Errors Fixed",
      url: "termux/termux-troubleshooting.html",
      description: "Termux Troubleshooting: Common Errors Fixed - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux troubleshooting: common errors fixed"]
    },
    {
      title: "Termux Safety: Permissions, Privacy and Legal Use",
      url: "termux/termux-security-privacy.html",
      description: "Termux Safety: Permissions, Privacy and Legal Use - HackEr404 guide.",
      date: "2026-12-20",
      category: "Termux",
      tags: ["termux", "termux safety: permissions, privacy and legal use"]
    },
    {
      title: "Fundamental Concepts of Computers",
      url: "networking/fundamental-concepts.html",
      description: "Fundamental Concepts of Computers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "fundamental concepts of computers"]
    },
    {
      title: "Role of Computers in Today's World",
      url: "networking/role-of-computer.html",
      description: "Role of Computers in Today's World - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "role of computers in today's world"]
    },
    {
      title: "Computer System",
      url: "networking/computer-system.html",
      description: "Computer System - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer system"]
    },
    {
      title: "Hardware and Software",
      url: "networking/hardware-and-software.html",
      description: "Hardware and Software - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "hardware and software"]
    },
    {
      title: "Analog and Digital Computers",
      url: "networking/analog-and-digital.html",
      description: "Analog and Digital Computers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "analog and digital computers"]
    },
    {
      title: "Types of Computers",
      url: "networking/types-of-computer.html",
      description: "Types of Computers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "types of computers"]
    },
    {
      title: "Generations of Computers",
      url: "networking/generations-of-computer.html",
      description: "Generations of Computers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "generations of computers"]
    },
    {
      title: "Operating System",
      url: "networking/operating-system.html",
      description: "Operating System - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "operating system"]
    },
    {
      title: "Programming Languages",
      url: "networking/programming-languages.html",
      description: "Programming Languages - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "programming languages"]
    },
    {
      title: "Software Programming",
      url: "networking/software-programming.html",
      description: "Software Programming - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "software programming"]
    },
    {
      title: "Algorithm and Flowchart",
      url: "networking/algorithm-flowchart.html",
      description: "Algorithm and Flowchart - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "algorithm and flowchart"]
    },
    {
      title: "Computer Applications",
      url: "networking/computer-applications.html",
      description: "Computer Applications - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer applications"]
    },
    {
      title: "Windows Desktop Elements",
      url: "networking/windows-desktop-elements.html",
      description: "Windows Desktop Elements - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "windows desktop elements"]
    },
    {
      title: "Computer Multimedia",
      url: "networking/computer-multimedia.html",
      description: "Computer Multimedia - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer multimedia"]
    },
    {
      title: "Data Processing",
      url: "networking/data-processing.html",
      description: "Data Processing - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "data processing"]
    },
    {
      title: "The Internet",
      url: "networking/internet.html",
      description: "The Internet - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "the internet"]
    },
    {
      title: "IP Address Guide",
      url: "ip-address/ip-address-guide.html",
      description: "Complete beginner guide to IP addresses: what an IP address is, public vs private, IPv4 vs IPv6, how to find your IP, how to protect it, and VPN vs proxy vs Tor.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["ip address", "what is my ip address", "types of ip address", "ipv4 vs ipv6", "how to hide ip address", "vpn vs proxy"]
    },
    {
      title: "What is an IP address?",
      url: "ip-address/what-is-an-ip-address.html",
      description: "What is an IP address? A simple beginner explanation of how IP addresses work, what they look like, what they reveal about you and how to check yours.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["what is an ip address", "ip address meaning", "how ip address works", "ipv4 address", "ip address example", "dhcp nat"]
    },
    {
      title: "Types of IP address",
      url: "ip-address/types-of-ip-address.html",
      description: "Types of IP address explained: public vs private, static vs dynamic, IPv4 vs IPv6, plus loopback, link-local and CGNAT ranges with examples.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["types of ip address", "public vs private ip", "static vs dynamic ip", "ipv4 vs ipv6", "private ip ranges", "127.0.0.1"]
    },
    {
      title: "Find my IP address",
      url: "ip-address/find-my-ip-address.html",
      description: "Find your public IP address, IPv6 address, approximate location, ISP and browser details instantly. Also learn how to find your private IP on Android, Windows and Linux.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["find my ip address", "what is my ip", "check my ip", "my public ip", "ip lookup", "my ip location"]
    },
    {
      title: "How to protect your IP address",
      url: "ip-address/how-to-protect-your-ip-address.html",
      description: "How to protect and hide your IP address: VPN, router security, safe links, IPv6 and WebRTC leaks, public Wi-Fi tips. Practical steps for Android, Windows and home networks.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["how to protect ip address", "how to hide ip address", "hide my ip", "change ip address", "ip leak", "webrtc leak"]
    },
    {
      title: "VPN vs proxy vs Tor",
      url: "ip-address/vpn-vs-proxy-vs-tor.html",
      description: "VPN vs proxy vs Tor explained simply: how each hides your IP address, encryption, speed, cost and when to use each. Includes HTTP, SOCKS and smart DNS notes.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["vpn vs proxy", "vpn vs tor", "proxy vs vpn", "what is a proxy server", "what is a vpn", "tor browser"]
    },
    {
      title: "Best VPN and proxy: how to choose",
      url: "ip-address/best-vpn-and-proxy-guide.html",
      description: "How to choose the best VPN and proxy server: no-log audits, jurisdiction, leak protection, speed, price and red flags. Includes Indian VPN rules and free VPN risks.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["best vpn", "best vpn for india", "best proxy server", "how to choose a vpn", "free vpn risks", "vpn no logs"]
    },
    {
      title: "IP subnet and CIDR calculator",
      url: "ip-address/ip-subnet-calculator.html",
      description: "Free IPv4 subnet and CIDR calculator: enter an IP and prefix to get network address, broadcast, subnet mask, wildcard, host range and number of hosts. Works offline in your browser.",
      date: "2026-12-25",
      category: "IP Address",
      tags: ["subnet calculator", "cidr calculator", "ip subnet calculator", "subnet mask", "network address", "broadcast address"]
    },
    {
      title: "Computer Networking",
      url: "networking/computer-networking.html",
      description: "Computer Networking - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer networking"]
    },
    {
      title: "Computer Networking Terminology",
      url: "networking/networking-terminology.html",
      description: "Computer Networking Terminology - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer networking terminology"]
    },
    {
      title: "Intranet and Extranet",
      url: "networking/extranet.html",
      description: "Intranet and Extranet - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "intranet and extranet"]
    },
    {
      title: "Mobile Computers",
      url: "networking/mobile-computer.html",
      description: "Mobile Computers - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "mobile computers"]
    },
    {
      title: "Electronic Commerce",
      url: "networking/electronic-commerce.html",
      description: "Electronic Commerce - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "electronic commerce"]
    },
    {
      title: "Computer Security",
      url: "networking/computer-security.html",
      description: "Computer Security - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer security"]
    },
    {
      title: "Computer Threats",
      url: "networking/computer-threats.html",
      description: "Computer Threats - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer threats"]
    },
    {
      title: "Computer Virus",
      url: "networking/computer-virus.html",
      description: "Computer Virus - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer virus"]
    },
    {
      title: "Computer Related Jobs",
      url: "networking/computer-related-jobs.html",
      description: "Computer Related Jobs - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer related jobs"]
    },
    {
      title: "Computer Science: Development",
      url: "networking/computer-science-development.html",
      description: "Computer Science: Development - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer science: development"]
    },
    {
      title: "Computer Science: Innovators",
      url: "networking/computer-science-innovators.html",
      description: "Computer Science: Innovators - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer science: innovators"]
    },
    {
      title: "Computer Science: Abbreviations",
      url: "networking/computer-science-abbreviations.html",
      description: "Computer Science: Abbreviations - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "computer science: abbreviations"]
    },
    {
      title: "Quick Guide",
      url: "networking/quick-guide.html",
      description: "Quick Guide - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "quick guide"]
    },
    {
      title: "Useful Resources",
      url: "networking/useful-resources.html",
      description: "Useful Resources - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "useful resources"]
    },
    {
      title: "Online Quiz",
      url: "networking/online-quiz.html",
      description: "Online Quiz - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "online quiz"]
    },
    {
      title: "Online Test",
      url: "networking/online-test.html",
      description: "Online Test - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "online test"]
    },
    {
      title: "Discussions",
      url: "networking/discussions.html",
      description: "Discussions - HackEr404 guide.",
      date: "2026-12-20",
      category: "Networking",
      tags: ["networking", "discussions"]
    },
    {
      title: "Networking and Linux for Bug Bounty",
      url: "bug-bounty/bb-networking-linux.html",
      description: "Networking and Linux for Bug Bounty - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "networking and linux for bug bounty"]
    },
    {
      title: "Web Basics: HTML, JavaScript, APIs, DevTools",
      url: "bug-bounty/bb-web-basics.html",
      description: "Web Basics: HTML, JavaScript, APIs, DevTools - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "web basics: html, javascript, apis, devtools"]
    },
    {
      title: "Security Concepts: AuthN, AuthZ, OWASP Top 10",
      url: "bug-bounty/bb-security-concepts.html",
      description: "Security Concepts: AuthN, AuthZ, OWASP Top 10 - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "security concepts: authn, authz, owasp top 10"]
    },
    {
      title: "Safe Practice Labs",
      url: "bug-bounty/bb-safe-labs.html",
      description: "Safe Practice Labs - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "safe practice labs"]
    },
    {
      title: "Proxy Mastery: Burp, ZAP, Caido",
      url: "bug-bounty/bb-proxy-mastery.html",
      description: "Proxy Mastery: Burp, ZAP, Caido - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "proxy mastery: burp, zap, caido"]
    },
    {
      title: "IDOR and Broken Access Control",
      url: "bug-bounty/bb-idor-access-control.html",
      description: "IDOR and Broken Access Control - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "idor and broken access control"]
    },
    {
      title: "Cross-Site Scripting (XSS)",
      url: "bug-bounty/bb-xss.html",
      description: "Cross-Site Scripting (XSS) - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "cross-site scripting (xss)"]
    },
    {
      title: "Server-Side Request Forgery (SSRF)",
      url: "bug-bounty/bb-ssrf.html",
      description: "Server-Side Request Forgery (SSRF) - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "server-side request forgery (ssrf)"]
    },
    {
      title: "SQL Injection for Bug Bounty",
      url: "bug-bounty/bb-sql-injection.html",
      description: "SQL Injection for Bug Bounty - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "sql injection for bug bounty"]
    },
    {
      title: "Authentication Bypass and Session Flaws",
      url: "bug-bounty/bb-auth-bypass.html",
      description: "Authentication Bypass and Session Flaws - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "authentication bypass and session flaws"]
    },
    {
      title: "Reconnaissance and Attack Surface Mapping",
      url: "bug-bounty/bb-recon-attack-surface.html",
      description: "Reconnaissance and Attack Surface Mapping - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "reconnaissance and attack surface mapping"]
    },
    {
      title: "Scripting and Automation",
      url: "bug-bounty/bb-automation-scripting.html",
      description: "Scripting and Automation - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "scripting and automation"]
    },
    {
      title: "Choosing Programs and Targets",
      url: "bug-bounty/bb-choosing-programs.html",
      description: "Choosing Programs and Targets - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "choosing programs and targets"]
    },
    {
      title: "Business Logic Flaws and Race Conditions",
      url: "bug-bounty/bb-business-logic.html",
      description: "Business Logic Flaws and Race Conditions - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "business logic flaws and race conditions"]
    },
    {
      title: "Writing Crisp Bug Reports",
      url: "bug-bounty/bb-writing-reports.html",
      description: "Writing Crisp Bug Reports - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "writing crisp bug reports"]
    },
    {
      title: "Scope, Law and Ethics",
      url: "bug-bounty/bb-legal-scope-ethics.html",
      description: "Scope, Law and Ethics - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "scope, law and ethics"]
    },
    {
      title: "Specialization Paths",
      url: "bug-bounty/bb-specialization.html",
      description: "Specialization Paths - HackEr404 guide.",
      date: "2026-12-20",
      category: "Bug Bounty",
      tags: ["bug bounty", "specialization paths"]
    },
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
      url: "tools/nmap-tutorial-1.html",
      description: "Scan networks, discover open ports and services step by step.",
      date: "2025-11-10",
      category: "Networking",
      tags: ["nmap", "scanning", "ports", "network", "tools"]
    },
    {
      title: "SQL Injection Tutorial",
      url: "tools/sql-injection.html",
      description: "Learn how SQL injection works and how to secure web databases.",
      date: "2025-11-20",
      category: "Tools",
      tags: ["sql", "sqli", "sqlmap", "web", "database"]
    },
    {
      title: "Burp Suite Basics",
      url: "tools/burp-suite-1.html",
      description: "Intercept and analyse web traffic using Burp Suite proxy.",
      date: "2025-11-25",
      category: "Tools",
      tags: ["burp", "proxy", "web", "intercept", "tools"]
    },
    {
      title: "Wireshark Tutorial",
      url: "tools/wireshark.html",
      description: "Capture and inspect network packets with Wireshark.",
      date: "2025-12-08",
      category: "Networking",
      tags: ["wireshark", "packets", "sniffing", "network", "tools"]
    },
    {
      title: "Kali Linux Commands",
      url: "tools/kali-linux-commands/kali-linux-basic-commands.html",
      description: "100+ essential Linux commands for beginners and learners.",
      date: "2025-12-10",
      category: "Kali Linux",
      tags: ["kali", "linux", "commands", "terminal", "bash"]
    },
    {
      title: "Termux Tricks",
      url: "termux/hidden-termux-tricks.html",
      description: "Turn your Android phone into a safe learning lab without root.",
      date: "2025-12-12",
      category: "Termux",
      tags: ["termux", "android", "mobile", "linux", "tricks"]
    },
    {
      title: "Bug Bounty Tutorial",
      url: "bug-bounty/bug-bounty-guide.html",
      description: "Beginner walkthrough to find bugs and submit your first report.",
      date: "2025-12-14",
      category: "Bug Bounty",
      tags: ["bug bounty", "report", "xss", "recon", "web"]
    },
    {
      title: "Networking Basics",
      url: "networking/networking-basics.html",
      description: "Core networking concepts every security learner should know.",
      date: "2025-12-16",
      category: "Networking",
      tags: ["networking", "ip", "tcp", "udp", "ports"]
    },
    {
      title: "Frontend Web Development",
      url: "web-development/index.html",
      description: "Build responsive websites using HTML, CSS and JavaScript.",
      date: "2025-12-18",
      category: "Web Dev",
      tags: ["html", "css", "javascript", "frontend", "web"]
    },
    {
      title: "All Hacking Tools",
      url: "tools/hacking-tools-index.html",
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
