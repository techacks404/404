/* Quiz data: window.H404_QUIZ[slug] = [{q,o,a,e}] */
window.H404_QUIZ={
"kali-linux-introduction": [
{
"q": "Who maintains Kali Linux?",
"o": [
"Canonical",
"OffSec",
"Red Hat"
],
"a": 1,
"e": "Kali is maintained by OffSec (formerly Offensive Security)."
},
{
"q": "Which release model does Kali use?",
"o": [
"Fixed yearly",
"Rolling",
"Only LTS"
],
"a": 1,
"e": "Kali is rolling: you update with apt."
},
{
"q": "When is it legal to test a system with Kali?",
"o": [
"Any public site",
"Only with ownership or written permission",
"Only at night"
],
"a": 1,
"e": "Always need ownership or written permission."
}
],
"kali-linux-documentation": [
{
"q": "Which site lists every Kali tool with install commands?",
"o": [
"kali.org/tools",
"github.com",
"debian.org"
],
"a": 0,
"e": "kali.org/tools has a page per tool."
},
{
"q": "Where do you report a Kali package bug?",
"o": [
"bugs.kali.org",
"Twitter",
"Any forum"
],
"a": 0,
"e": "bugs.kali.org is the official bug tracker."
},
{
"q": "Which command shows a manual page?",
"o": [
"help me",
"man command",
"docs command"
],
"a": 1,
"e": "man shows the manual page."
}
],
"install-kali-linux-desktop": [
{
"q": "Which Kali image is normally used for a regular install?",
"o": [
"Weekly",
"Installer",
"Everything only"
],
"a": 1,
"e": "The Installer image is the standard choice."
},
{
"q": "How do you check an ISO is genuine?",
"o": [
"Open it",
"Compare SHA256 and verify the signature",
"Rename it"
],
"a": 1,
"e": "Verify SHA256SUMS and its GPG signature."
},
{
"q": "What does Guided - use entire disk do?",
"o": [
"Keeps all data",
"Wipes the selected disk",
"Only formats USB"
],
"a": 1,
"e": "It erases the selected disk."
}
],
"kali-linux-bare-metal": [
{
"q": "Minimum free space to leave for Kali in dual boot?",
"o": [
"2 GB",
"About 20 GB",
"1 TB"
],
"a": 1,
"e": "Leave at least 20 GB, more is better."
},
{
"q": "Which Windows feature should be disabled before dual boot?",
"o": [
"Fast Startup",
"Windows Update",
"Defender only"
],
"a": 0,
"e": "Fast Startup leaves NTFS in an unclean state."
},
{
"q": "What does encrypted LVM protect?",
"o": [
"Only the BIOS",
"Your disk data at rest",
"Wi-Fi"
],
"a": 1,
"e": "It encrypts the data on disk with a passphrase."
}
],
"kali-linux-virtual-machines": [
{
"q": "Which network mode keeps a lab off the internet but lets VMs talk?",
"o": [
"NAT",
"Host-only",
"Bridged"
],
"a": 1,
"e": "Host-only isolates guests from the internet."
},
{
"q": "What is the benefit of snapshots?",
"o": [
"Faster CPU",
"Roll back after mistakes",
"Free RAM"
],
"a": 1,
"e": "Snapshots let you restore a previous state."
},
{
"q": "Which setting must be on in firmware for VMs?",
"o": [
"VT-x / AMD-V",
"Secure Boot",
"Fast Boot"
],
"a": 0,
"e": "Hardware virtualization must be enabled."
}
],
"kali-linux-usb-live-persistence": [
{
"q": "What do you need to save files between Live boots?",
"o": [
"Persistence",
"A bigger monitor",
"Wi-Fi"
],
"a": 0,
"e": "A persistence partition stores your changes."
},
{
"q": "Which tool safely writes an ISO on Windows in image mode?",
"o": [
"Notepad",
"Rufus or balenaEtcher",
"Paint"
],
"a": 1,
"e": "Rufus (DD mode) or balenaEtcher."
},
{
"q": "What happens in plain Live mode after reboot?",
"o": [
"Files stay",
"Changes are lost",
"Disk is encrypted"
],
"a": 1,
"e": "Without persistence changes are lost."
}
],
"kali-linux-wsl": [
{
"q": "Which command installs Kali in WSL?",
"o": [
"wsl --install -d kali-linux",
"apt install wsl",
"kali --wsl"
],
"a": 0,
"e": "wsl --install -d kali-linux."
},
{
"q": "What does wsl --unregister do?",
"o": [
"Updates Kali",
"Deletes the distro and its data",
"Restarts WSL"
],
"a": 1,
"e": "It removes the distro and all data."
},
{
"q": "Which WSL version does Win-KeX need?",
"o": [
"WSL 1",
"WSL 2",
"Any"
],
"a": 1,
"e": "Win-KeX needs WSL 2."
}
],
"kali-win-kex": [
{
"q": "Which kex mode is the only one on ARM?",
"o": [
"Window",
"Enhanced Session Mode",
"Seamless"
],
"a": 1,
"e": "ESM is the only mode on ARM."
},
{
"q": "How do you stop a Win-KeX session?",
"o": [
"kex --stop",
"exit now",
"wsl --kill"
],
"a": 0,
"e": "kex --stop ends the session."
},
{
"q": "Which command starts Window mode with sound?",
"o": [
"kex --win -s",
"kex start",
"kex --esm"
],
"a": 0,
"e": "kex --win -s."
}
],
"install-kali-linux-macos": [
{
"q": "Best option on Apple Silicon Macs?",
"o": [
"Native dual boot",
"A VM with the ARM64 image",
"Rosetta only"
],
"a": 1,
"e": "Use UTM, Parallels or VMware Fusion with ARM64."
},
{
"q": "Which key do you hold at Intel Mac boot to choose a drive?",
"o": [
"Option",
"Shift",
"Tab"
],
"a": 0,
"e": "Hold Option (Alt)."
},
{
"q": "What extra device did UTM installs need first?",
"o": [
"Serial device",
"Sound card",
"Camera"
],
"a": 0,
"e": "Add a Serial device for the console installer."
}
],
"kali-linux-containers-docker": [
{
"q": "Which command runs the official Kali image?",
"o": [
"docker run -it kalilinux/kali-rolling",
"docker kali start",
"kali docker run"
],
"a": 0,
"e": "docker run -it kalilinux/kali-rolling."
},
{
"q": "Why are tools missing in the container?",
"o": [
"Image is minimal",
"Docker blocks them",
"They are paid"
],
"a": 0,
"e": "Install metapackages such as kali-linux-headless."
},
{
"q": "How do you keep files after deleting the container?",
"o": [
"Use a volume (-v)",
"Use sudo",
"Use --rm"
],
"a": 0,
"e": "Mount a host folder with -v."
}
],
"kali-linux-cloud": [
{
"q": "Where should SSH access be allowed from?",
"o": [
"Everywhere",
"Only your own IP",
"Nowhere"
],
"a": 1,
"e": "Restrict the security group to your IP."
},
{
"q": "How do you reach a GUI safely on a server?",
"o": [
"Open RDP to the internet",
"SSH tunnel",
"Disable firewall"
],
"a": 1,
"e": "Tunnel it through SSH."
},
{
"q": "Who sets the rules for scanning from a cloud provider?",
"o": [
"The provider's policy",
"Nobody",
"Only Kali"
],
"a": 0,
"e": "Read the provider's penetration testing policy."
}
],
"kali-linux-arm-raspberry-pi": [
{
"q": "Default login on Kali ARM images?",
"o": [
"kali / kali",
"admin / admin",
"root / toor"
],
"a": 0,
"e": "ARM images use kali / kali."
},
{
"q": "Why use a USB Wi-Fi adapter on Pi 5?",
"o": [
"Internal Wi-Fi lacks Nexmon monitor support",
"It is cheaper",
"Pi 5 has no Wi-Fi"
],
"a": 0,
"e": "No Nexmon support for the internal chip."
},
{
"q": "Which package adds the default tools on a small image?",
"o": [
"kali-linux-default",
"kali-minimal",
"kali-all"
],
"a": 0,
"e": "Install kali-linux-default."
}
],
"install-kali-linux-android": [
{
"q": "Which edition needs no root?",
"o": [
"NetHunter Rootless",
"NetHunter Lite",
"NetHunter Full"
],
"a": 0,
"e": "Rootless runs through Termux."
},
{
"q": "Which app is used for Rootless install?",
"o": [
"Termux",
"WhatsApp",
"Chrome"
],
"a": 0,
"e": "Termux from F-Droid."
},
{
"q": "Biggest risk of flashing a phone?",
"o": [
"Faster battery",
"Bricking or voiding warranty",
"More RAM"
],
"a": 1,
"e": "Wrong files can brick the device."
}
],
"kali-linux-mobile": [
{
"q": "NetHunter Pro runs on?",
"o": [
"Linux phones like PinePhone",
"Only iPhone",
"Smart TVs"
],
"a": 0,
"e": "NetHunter Pro targets Linux-first devices."
},
{
"q": "How can iPhone users use Kali?",
"o": [
"Install natively",
"Remote via SSH/RDP",
"Not possible at all"
],
"a": 1,
"e": "Connect remotely to a Kali VM or server."
},
{
"q": "Which option needs no root on Android?",
"o": [
"Full",
"Lite",
"Rootless"
],
"a": 2,
"e": "Rootless."
}
],
"kali-nethunter": [
{
"q": "Which edition has a custom kernel?",
"o": [
"Rootless",
"Lite",
"Full"
],
"a": 2,
"e": "Full includes the device kernel."
},
{
"q": "What is KeX?",
"o": [
"A firewall",
"Kali desktop on the phone/HDMI",
"A Wi-Fi tool"
],
"a": 1,
"e": "KeX gives a Kali desktop."
},
{
"q": "What to do if the hash does not match?",
"o": [
"Flash anyway",
"Stop and download again",
"Rename file"
],
"a": 1,
"e": "Never flash unverified files."
}
],
"kali-linux-tools-installation": [
{
"q": "Fix for externally-managed-environment?",
"o": [
"pipx or a venv",
"sudo pip --force",
"Delete Python"
],
"a": 0,
"e": "Use pipx or virtual environments."
},
{
"q": "Which metapackage installs CLI tools without GUI?",
"o": [
"kali-linux-headless",
"kali-desktop-xfce",
"kali-themes"
],
"a": 0,
"e": "kali-linux-headless."
},
{
"q": "Which upgrade command suits Kali?",
"o": [
"apt upgrade only",
"apt full-upgrade",
"apt purge"
],
"a": 1,
"e": "Use full-upgrade on rolling releases."
}
],
"kali-linux-tools-list": [
{
"q": "Which tool is the core web proxy?",
"o": [
"Burp Suite",
"Aircrack",
"Gparted"
],
"a": 0,
"e": "Burp Suite intercepts web traffic."
},
{
"q": "Which tool captures and analyses packets?",
"o": [
"Wireshark",
"Nikto",
"Hashcat"
],
"a": 0,
"e": "Wireshark."
},
{
"q": "Where is a metapackage group like kali-tools-web useful?",
"o": [
"Install a category at once",
"Change wallpaper",
"Reset password"
],
"a": 0,
"e": "It installs all tools of a category."
}
],
"kali-linux-basic-commands": [
{
"q": "Which command prints the current directory?",
"o": [
"pwd",
"ls",
"cd"
],
"a": 0,
"e": "pwd."
},
{
"q": "What does chmod +x file do?",
"o": [
"Deletes",
"Makes it executable",
"Copies"
],
"a": 1,
"e": "Adds execute permission."
},
{
"q": "Which shows your IP addresses?",
"o": [
"ip a",
"pwd",
"id"
],
"a": 0,
"e": "ip a."
}
],
"kali-linux-intermediate-commands": [
{
"q": "What does the pipe | do?",
"o": [
"Sends output to another command",
"Deletes files",
"Starts SSH"
],
"a": 0,
"e": "It passes one command's output as another's input."
},
{
"q": "Which command searches text?",
"o": [
"grep",
"cp",
"pwd"
],
"a": 0,
"e": "grep."
},
{
"q": "How do you run a command in the background?",
"o": [
"Add &",
"Add !",
"Add ?"
],
"a": 0,
"e": "Append & to the command."
}
],
"kali-linux-pro-commands": [
{
"q": "What does ssh -L do?",
"o": [
"Local port forwarding",
"Logs out",
"Lists keys"
],
"a": 0,
"e": "-L forwards a local port."
},
{
"q": "Which tool keeps terminal sessions alive?",
"o": [
"tmux",
"cat",
"nano"
],
"a": 0,
"e": "tmux."
},
{
"q": "What should come before any pivot or scan?",
"o": [
"Written scope",
"More speed",
"Root login"
],
"a": 0,
"e": "Written scope and permission."
}
],
"kali-linux-cheat-sheet": [
{
"q": "Which command updates package lists?",
"o": [
"sudo apt update",
"sudo apt remove",
"apt show"
],
"a": 0,
"e": "apt update."
},
{
"q": "Which shows listening ports?",
"o": [
"ss -tulpn",
"ls -la",
"df -h"
],
"a": 0,
"e": "ss -tulpn."
},
{
"q": "How do you stop a running command?",
"o": [
"Ctrl+C",
"Ctrl+L",
"Tab"
],
"a": 0,
"e": "Ctrl+C."
}
],
"kali-linux-not-booting-fix": [
{
"q": "Which boot option often fixes a black screen?",
"o": [
"nomodeset",
"quiet",
"rw"
],
"a": 0,
"e": "nomodeset disables kernel mode setting temporarily."
},
{
"q": "What repairs a missing boot loader?",
"o": [
"grub-install + update-grub from chroot",
"Delete /boot",
"apt autoremove"
],
"a": 0,
"e": "Reinstall GRUB from a rescue chroot."
},
{
"q": "A login loop is often caused by?",
"o": [
"Full disk or wrong ownership",
"Too much RAM",
"Wrong time zone"
],
"a": 0,
"e": "Check df -h and file ownership."
}
],
"kali-wifi-adapter-not-detected": [
{
"q": "Which command shows USB devices?",
"o": [
"lsusb",
"lsblk",
"pwd"
],
"a": 0,
"e": "lsusb."
},
{
"q": "What shows a blocked radio?",
"o": [
"rfkill list",
"ip route",
"df"
],
"a": 0,
"e": "rfkill list."
},
{
"q": "In a VM, how do you get Wi-Fi tools working?",
"o": [
"Pass a USB adapter to the VM",
"Nothing needed",
"Reinstall Windows"
],
"a": 0,
"e": "The VM only sees wired networking otherwise."
}
],
"apt-update-errors-kali": [
{
"q": "Official fix for old signing keys?",
"o": [
"Download the current Kali keyring",
"Disable signature checks",
"Delete apt"
],
"a": 0,
"e": "Replace the keyring from archive.kali.org."
},
{
"q": "Which repo suite is correct for Kali?",
"o": [
"kali-rolling",
"stable",
"focal"
],
"a": 0,
"e": "Only kali-rolling."
},
{
"q": "When can you remove the dpkg lock file?",
"o": [
"Only if no apt/dpkg process runs",
"Always",
"Never"
],
"a": 0,
"e": "Check processes first."
}
],
"kali-linux-root-password": [
{
"q": "How do you open a root shell on modern Kali?",
"o": [
"sudo -i",
"login root",
"su kali"
],
"a": 0,
"e": "sudo -i uses your own password."
},
{
"q": "What does a forgotten password reset need on an encrypted disk?",
"o": [
"The disk passphrase",
"Nothing",
"A new BIOS"
],
"a": 0,
"e": "The passphrase is required."
},
{
"q": "Safest SSH setting?",
"o": [
"PermitRootLogin no",
"PermitRootLogin yes",
"No password"
],
"a": 0,
"e": "Disable root login."
}
],
"kali-linux-default-password": [
{
"q": "Default login on pre-built Kali VMs?",
"o": [
"kali / kali",
"root / toor",
"admin / 1234"
],
"a": 0,
"e": "kali / kali."
},
{
"q": "Does the installer ISO have a default password?",
"o": [
"No, you create it",
"Yes, kali",
"Yes, root"
],
"a": 0,
"e": "You choose it."
},
{
"q": "First thing to do after login?",
"o": [
"Change the password",
"Disable updates",
"Open SSH to all"
],
"a": 0,
"e": "Change default credentials."
}
],
"kali-vs-parrot-vs-ubuntu": [
{
"q": "Which is a general-purpose OS?",
"o": [
"Ubuntu",
"Kali",
"Both security-only"
],
"a": 0,
"e": "Ubuntu is general purpose."
},
{
"q": "Best beginner setup for security courses?",
"o": [
"Kali in a VM",
"Delete Windows",
"Only Parrot"
],
"a": 0,
"e": "A Kali VM keeps your main OS safe."
},
{
"q": "What matters more than the distro?",
"o": [
"Skills",
"Wallpaper",
"Brand"
],
"a": 0,
"e": "Skills matter most."
}
],
"nmap-tutorial-1": [
{
"q": "Which command is a ping scan?",
"o": [
"nmap -sn",
"nmap -sV",
"nmap -O"
],
"a": 0,
"e": "-sn discovers hosts only."
},
{
"q": "What does -sV find?",
"o": [
"Service versions",
"Passwords",
"Wi-Fi"
],
"a": 0,
"e": "Version detection."
},
{
"q": "What does filtered mean?",
"o": [
"A firewall hides the port",
"Port is open",
"Host is down"
],
"a": 0,
"e": "Packets are blocked or dropped."
}
],
"wireshark": [
{
"q": "Which is a display filter?",
"o": [
"http",
"port 80 (capture)",
"-i eth0"
],
"a": 0,
"e": "http is a display filter."
},
{
"q": "Why is HTTP risky?",
"o": [
"Readable in plain text",
"It is slow",
"It is paid"
],
"a": 0,
"e": "HTTP is not encrypted."
},
{
"q": "Command-line capture tool?",
"o": [
"tcpdump",
"chmod",
"tar"
],
"a": 0,
"e": "tcpdump or tshark."
}
],
"burp-suite-1": [
{
"q": "Default Burp proxy listener?",
"o": [
"127.0.0.1:8080",
"0.0.0.0:22",
"127.0.0.1:53"
],
"a": 0,
"e": "127.0.0.1:8080."
},
{
"q": "Which tool replays and edits requests?",
"o": [
"Repeater",
"Decoder",
"Sequencer only"
],
"a": 0,
"e": "Repeater."
},
{
"q": "Where may you test with Burp?",
"o": [
"Your lab or in-scope programs",
"Any site",
"School sites"
],
"a": 0,
"e": "Only authorised targets."
}
],
"sql-injection": [
{
"q": "Best fix for SQL injection?",
"o": [
"Prepared statements",
"Hide the page",
"Longer URLs"
],
"a": 0,
"e": "Parameterised queries."
},
{
"q": "Why does SQLi happen?",
"o": [
"Input is concatenated into queries",
"Too much RAM",
"HTTPS"
],
"a": 0,
"e": "The input becomes part of the SQL."
},
{
"q": "Which account setting limits damage?",
"o": [
"Least privilege DB user",
"Root DB user",
"No password"
],
"a": 0,
"e": "Use minimal permissions."
}
],
"fundamental-concepts": [
{
"q": "Which cycle describes how a computer works?",
"o": [
"Input, process, output",
"Print, scan, copy",
"Boot, burn, bake"
],
"a": 0,
"e": "A computer takes input, processes it, stores data and produces output."
},
{
"q": "What is a byte?",
"o": [
"1 bit",
"8 bits",
"1,000 bits"
],
"a": 1,
"e": "A byte is eight bits."
}
],
"role-of-computer": [
{
"q": "Which field uses computers for online transactions?",
"o": [
"Banking",
"Only gaming",
"None"
],
"a": 0,
"e": "Banks rely on computers for accounts and payments."
},
{
"q": "Computers in education help mainly with?",
"o": [
"E-learning and research",
"Removing teachers only",
"Nothing"
],
"a": 0,
"e": "They enable e-learning, research and digital resources."
}
],
"computer-system": [
{
"q": "Which part is called the brain of the computer?",
"o": [
"CPU",
"Monitor",
"Mouse"
],
"a": 0,
"e": "The CPU executes instructions."
},
{
"q": "RAM is?",
"o": [
"Volatile working memory",
"Permanent storage",
"An input device"
],
"a": 0,
"e": "RAM is fast, temporary memory that loses data without power."
}
],
"hardware-and-software": [
{
"q": "Which is software?",
"o": [
"Web browser",
"Keyboard",
"Motherboard"
],
"a": 0,
"e": "A browser is a program."
},
{
"q": "Which is hardware?",
"o": [
"SSD",
"Windows",
"Excel"
],
"a": 0,
"e": "An SSD is a physical storage device."
}
],
"analog-and-digital": [
{
"q": "Digital computers represent data using?",
"o": [
"Binary digits",
"Continuous waves only",
"Colours"
],
"a": 0,
"e": "They use 0s and 1s."
},
{
"q": "A thermometer with a mercury column is?",
"o": [
"Analog",
"Digital",
"Binary"
],
"a": 0,
"e": "It shows continuous values."
}
],
"types-of-computer": [
{
"q": "Which is the largest and most powerful type?",
"o": [
"Supercomputer",
"Laptop",
"Smartphone"
],
"a": 0,
"e": "Supercomputers handle massive calculations."
},
{
"q": "A computer designed for one person is a?",
"o": [
"Personal computer",
"Mainframe",
"Cluster"
],
"a": 0,
"e": "PCs are built for individual use."
}
],
"generations-of-computer": [
{
"q": "First-generation computers used?",
"o": [
"Vacuum tubes",
"Transistors",
"Microprocessors"
],
"a": 0,
"e": "Vacuum tubes powered the earliest machines."
},
{
"q": "Which technology marks the third generation?",
"o": [
"Integrated circuits",
"Vacuum tubes",
"Punch cards"
],
"a": 0,
"e": "ICs replaced discrete transistors."
}
],
"data-processing": [
{
"q": "The usual order of data processing is?",
"o": [
"Collection, processing, output",
"Output, collection, input",
"Storage only"
],
"a": 0,
"e": "Data is collected, processed and then presented."
},
{
"q": "Processed data with meaning is called?",
"o": [
"Information",
"Noise",
"Hardware"
],
"a": 0,
"e": "Information is processed, useful data."
}
],
"operating-system": [
{
"q": "Which is an operating system?",
"o": [
"Linux",
"Chrome extension",
"Router"
],
"a": 0,
"e": "Linux is an OS."
},
{
"q": "An OS manages?",
"o": [
"Memory, files and devices",
"Only the screen",
"Only the internet"
],
"a": 0,
"e": "It coordinates hardware resources."
}
],
"programming-languages": [
{
"q": "Which language is mainly used for web page structure?",
"o": [
"HTML",
"Assembly",
"SQL"
],
"a": 0,
"e": "HTML defines page structure."
},
{
"q": "A compiler?",
"o": [
"Translates source code to machine code",
"Draws images",
"Deletes files"
],
"a": 0,
"e": "It converts code before running."
}
],
"software-programming": [
{
"q": "What is debugging?",
"o": [
"Finding and fixing errors",
"Writing documentation",
"Installing apps"
],
"a": 0,
"e": "Debugging removes bugs."
},
{
"q": "Source code is?",
"o": [
"Human-readable program text",
"Hardware",
"A network"
],
"a": 0,
"e": "Programmers write source code."
}
],
"algorithm-flowchart": [
{
"q": "A diamond in a flowchart shows?",
"o": [
"A decision",
"Start",
"Output"
],
"a": 0,
"e": "Diamonds represent yes/no decisions."
},
{
"q": "An algorithm is?",
"o": [
"A finite set of steps",
"A computer part",
"A cable"
],
"a": 0,
"e": "It solves a problem step by step."
}
],
"computer-applications": [
{
"q": "Which is a spreadsheet application?",
"o": [
"Excel",
"Paint",
"Zip"
],
"a": 0,
"e": "Spreadsheets hold tables and formulas."
},
{
"q": "Which application suits writing letters?",
"o": [
"Word processor",
"Calculator",
"Terminal"
],
"a": 0,
"e": "Word processors format text."
}
],
"windows-desktop-elements": [
{
"q": "The strip at the bottom of Windows showing open apps is the?",
"o": [
"Taskbar",
"Ribbon",
"Dock bar"
],
"a": 0,
"e": "The taskbar lists running apps."
},
{
"q": "Where deleted files first go?",
"o": [
"Recycle Bin",
"Control Panel",
"Start Menu"
],
"a": 0,
"e": "The Recycle Bin holds them until emptied."
}
],
"computer-multimedia": [
{
"q": "Multimedia combines?",
"o": [
"Text, audio, images and video",
"Only text",
"Only cables"
],
"a": 0,
"e": "It mixes several media types."
},
{
"q": "Which format is a common image format?",
"o": [
"JPEG",
"MP3",
"DOCX"
],
"a": 0,
"e": "JPEG is an image format."
}
],
"internet": [
{
"q": "Who built the web at CERN?",
"o": [
"Tim Berners-Lee",
"Alan Turing",
"Bill Gates"
],
"a": 0,
"e": "Tim Berners-Lee invented the World Wide Web."
},
{
"q": "The Internet is?",
"o": [
"A global network of networks",
"One big computer",
"A browser"
],
"a": 0,
"e": "It connects many networks."
}
],
"computer-networking": [
{
"q": "DNS converts?",
"o": [
"Names to IP addresses",
"Files to images",
"Voltage to light"
],
"a": 0,
"e": "DNS resolves domain names."
},
{
"q": "Which layer model has 7 layers?",
"o": [
"OSI",
"TCP/IP",
"HTTP"
],
"a": 0,
"e": "OSI has seven layers."
}
],
"networking-terminology": [
{
"q": "What does LAN stand for?",
"o": [
"Local Area Network",
"Large Area Node",
"Linked Access Network"
],
"a": 0,
"e": "A LAN covers a small area."
},
{
"q": "A router?",
"o": [
"Forwards packets between networks",
"Stores web pages",
"Prints"
],
"a": 0,
"e": "Routers connect networks."
}
],
"extranet": [
{
"q": "An extranet is shared with?",
"o": [
"Trusted outside partners",
"Everyone",
"Nobody"
],
"a": 0,
"e": "Extranets give selected outsiders access."
},
{
"q": "An intranet is?",
"o": [
"Private to an organisation",
"Public",
"A virus"
],
"a": 0,
"e": "Intranets are internal."
}
],
"mobile-computer": [
{
"q": "Which is a mobile computer?",
"o": [
"Smartphone",
"Desktop tower",
"Server rack"
],
"a": 0,
"e": "Smartphones are portable computers."
},
{
"q": "Mobile devices commonly use?",
"o": [
"Wireless connections",
"Only Ethernet",
"Dial-up only"
],
"a": 0,
"e": "Wi-Fi and cellular networks."
}
],
"electronic-commerce": [
{
"q": "E-commerce means?",
"o": [
"Buying and selling online",
"Electric cars",
"Email only"
],
"a": 0,
"e": "It is online trade."
},
{
"q": "A common secure payment sign in the browser is?",
"o": [
"HTTPS",
"FTP",
"HTTP only"
],
"a": 0,
"e": "HTTPS encrypts the connection."
}
],
"computer-security": [
{
"q": "MFA means?",
"o": [
"Multi-factor authentication",
"Main file access",
"Mobile firewall app"
],
"a": 0,
"e": "It uses more than one proof of identity."
},
{
"q": "Best habit for passwords?",
"o": [
"Unique per site",
"Reuse one",
"Share them"
],
"a": 0,
"e": "Reuse lets one breach spread."
}
],
"computer-threats": [
{
"q": "Phishing tries to?",
"o": [
"Trick you into giving information",
"Speed up the PC",
"Update software"
],
"a": 0,
"e": "It is social engineering."
},
{
"q": "Ransomware?",
"o": [
"Locks files and demands payment",
"Cleans disks",
"Boosts Wi-Fi"
],
"a": 0,
"e": "Backups are the best defence."
}
],
"computer-virus": [
{
"q": "Antivirus software?",
"o": [
"Detects and removes malware",
"Writes code",
"Builds networks"
],
"a": 0,
"e": "It scans for known threats."
},
{
"q": "A virus spreads by?",
"o": [
"Attaching to files or programs",
"Cooling fans",
"Monitors"
],
"a": 0,
"e": "It needs a host file."
}
],
"computer-related-jobs": [
{
"q": "Who builds software?",
"o": [
"Software developer",
"Cable fitter only",
"Accountant only"
],
"a": 0,
"e": "Developers write programs."
},
{
"q": "Who protects systems from attacks?",
"o": [
"Security analyst",
"Graphic artist only",
"Cashier"
],
"a": 0,
"e": "Security analysts defend systems."
}
],
"computer-science-development": [
{
"q": "ENIAC was an early?",
"o": [
"Electronic computer",
"Phone",
"Browser"
],
"a": 0,
"e": "It was a pioneering electronic computer."
},
{
"q": "The transistor replaced?",
"o": [
"Vacuum tubes",
"Keyboards",
"Floppies"
],
"a": 0,
"e": "Transistors were smaller and more reliable."
}
],
"computer-science-innovators": [
{
"q": "Who is called the first programmer?",
"o": [
"Ada Lovelace",
"Linus Torvalds",
"Steve Jobs"
],
"a": 0,
"e": "She wrote an algorithm for the Analytical Engine."
},
{
"q": "Who started the Linux kernel?",
"o": [
"Linus Torvalds",
"Dennis Ritchie",
"Grace Hopper"
],
"a": 0,
"e": "Torvalds began Linux in 1991."
}
],
"computer-science-abbreviations": [
{
"q": "HTTP stands for?",
"o": [
"HyperText Transfer Protocol",
"High Text Transfer Port",
"Home Tool Transfer Process"
],
"a": 0,
"e": "It is the web protocol."
},
{
"q": "USB stands for?",
"o": [
"Universal Serial Bus",
"United System Board",
"Unified Storage Block"
],
"a": 0,
"e": "A common connection standard."
}
],
"bb-networking-linux": [
{
"q": "Which port does HTTPS use by default?",
"o": [
"443",
"21",
"25"
],
"a": 0,
"e": "HTTPS uses TCP port 443."
},
{
"q": "Which command shows the current directory?",
"o": [
"pwd",
"cat",
"chmod"
],
"a": 0,
"e": "pwd prints the working directory."
}
],
"bb-web-basics": [
{
"q": "Where can you inspect requests in a browser?",
"o": [
"DevTools Network tab",
"Task Manager",
"BIOS"
],
"a": 0,
"e": "The Network tab lists requests."
},
{
"q": "JSON is used for?",
"o": [
"API data",
"Booting",
"Printing"
],
"a": 0,
"e": "APIs commonly exchange JSON."
}
],
"bb-security-concepts": [
{
"q": "Authentication answers?",
"o": [
"Who are you?",
"What can you do?",
"Where are you?"
],
"a": 0,
"e": "Authorization decides what you can do."
},
{
"q": "OWASP Top 10 is?",
"o": [
"A list of common web risks",
"A tool",
"A law"
],
"a": 0,
"e": "An awareness document."
}
],
"bb-safe-labs": [
{
"q": "Where should beginners practise?",
"o": [
"Intentionally vulnerable labs",
"Random websites",
"Their school server"
],
"a": 0,
"e": "Labs like PortSwigger Academy are made for it."
},
{
"q": "Why isolate a local lab?",
"o": [
"To keep vulnerable apps off the internet",
"To go faster",
"For colours"
],
"a": 0,
"e": "Vulnerable apps must not be exposed."
}
],
"bb-proxy-mastery": [
{
"q": "Default Burp listener address?",
"o": [
"127.0.0.1:8080",
"0.0.0.0:22",
"8.8.8.8:53"
],
"a": 0,
"e": "It listens locally on 8080."
},
{
"q": "Why set a proxy scope?",
"o": [
"Avoid touching out-of-scope hosts",
"Hide traffic",
"Speed Wi-Fi"
],
"a": 0,
"e": "Scope limits what is captured and tested."
}
],
"bb-idor-access-control": [
{
"q": "IDOR is a failure of?",
"o": [
"Authorization",
"Encryption speed",
"Fonts"
],
"a": 0,
"e": "The server fails to check who owns the object."
},
{
"q": "Best fix?",
"o": [
"Server-side ownership checks",
"Hide the ID",
"Longer URLs"
],
"a": 0,
"e": "Obscurity is not access control."
}
],
"bb-xss": [
{
"q": "The core defence against XSS is?",
"o": [
"Context-aware output encoding",
"Bigger passwords",
"Disable images"
],
"a": 0,
"e": "Treat user input as data, not code."
},
{
"q": "CSP helps by?",
"o": [
"Limiting which scripts run",
"Speeding sites",
"Compressing images"
],
"a": 0,
"e": "It restricts script sources."
}
],
"bb-ssrf": [
{
"q": "SSRF makes the server?",
"o": [
"Send requests on an attacker's behalf",
"Crash",
"Print"
],
"a": 0,
"e": "The server is tricked into making requests."
},
{
"q": "A key defence is?",
"o": [
"Allow-lists for outbound requests",
"Longer URLs",
"Bigger disks"
],
"a": 0,
"e": "Only permitted destinations."
}
],
"bb-sql-injection": [
{
"q": "Best defence against SQL injection?",
"o": [
"Parameterised queries",
"Hiding errors only",
"Short passwords"
],
"a": 0,
"e": "Parameters keep data separate from code."
},
{
"q": "Why does SQLi happen?",
"o": [
"Input is mixed into queries",
"Slow disks",
"Old keyboards"
],
"a": 0,
"e": "Untrusted input becomes query code."
}
],
"bb-auth-bypass": [
{
"q": "Good session cookies should be?",
"o": [
"Random and flagged Secure/HttpOnly",
"Predictable",
"Shared"
],
"a": 0,
"e": "Unpredictable and protected."
},
{
"q": "MFA protects against?",
"o": [
"Stolen passwords alone",
"Power cuts",
"Slow Wi-Fi"
],
"a": 0,
"e": "A second factor blocks password-only logins."
}
],
"bb-recon-attack-surface": [
{
"q": "Recon should start with?",
"o": [
"Reading the program scope",
"Scanning everything",
"Guessing"
],
"a": 0,
"e": "Only in-scope assets are allowed."
},
{
"q": "Why limit request rates?",
"o": [
"Avoid harming the service",
"Look cool",
"Save ink"
],
"a": 0,
"e": "Programs forbid disruption."
}
],
"bb-automation-scripting": [
{
"q": "Scanner results should be?",
"o": [
"Verified manually",
"Submitted directly",
"Ignored"
],
"a": 0,
"e": "Scanners produce false positives."
},
{
"q": "Good automation tasks include?",
"o": [
"Organising notes and diffing output",
"Attacking out-of-scope hosts",
"Spamming"
],
"a": 0,
"e": "Automate your own workflow."
}
],
"bb-choosing-programs": [
{
"q": "A VDP usually?",
"o": [
"Accepts reports without payment",
"Always pays",
"Bans reports"
],
"a": 0,
"e": "VDPs often give recognition, not money."
},
{
"q": "Safe harbor means?",
"o": [
"Legal protection if you follow the rules",
"Free money",
"Unlimited scope"
],
"a": 0,
"e": "It protects good-faith research within policy."
}
],
"bb-business-logic": [
{
"q": "Business logic flaws are?",
"o": [
"Mistakes in how app rules are enforced",
"Typing errors",
"Hardware faults"
],
"a": 0,
"e": "Scanners rarely find them."
},
{
"q": "A race condition involves?",
"o": [
"Timing of simultaneous actions",
"Slow CPUs",
"Wrong colours"
],
"a": 0,
"e": "Concurrent requests may break assumptions."
}
],
"bb-writing-reports": [
{
"q": "A good report includes?",
"o": [
"Steps, impact and minimal proof",
"Insults",
"Only a screenshot"
],
"a": 0,
"e": "Triagers need clear reproducible steps."
},
{
"q": "How to treat triagers?",
"o": [
"Patiently",
"Message daily",
"Threaten"
],
"a": 0,
"e": "Avoid pestering."
}
],
"bb-legal-scope-ethics": [
{
"q": "Out-of-scope testing is?",
"o": [
"Not allowed",
"Fine",
"Encouraged"
],
"a": 0,
"e": "Stay inside the written scope."
},
{
"q": "If you see other users' data?",
"o": [
"Stop and report",
"Download it",
"Share it"
],
"a": 0,
"e": "Minimise access and report."
}
],
"bb-specialization": [
{
"q": "When should you specialise?",
"o": [
"After steady valid reports",
"On day one",
"Never"
],
"a": 0,
"e": "Build a base first."
},
{
"q": "Which is a specialisation?",
"o": [
"Mobile security",
"Typing speed",
"Photography"
],
"a": 0,
"e": "Mobile is one branch."
}
],
"online-quiz": [
{
"q": "Processed data with meaning is called?",
"o": [
"Information",
"Noise",
"Hardware"
],
"a": 0,
"e": "Information is processed, useful data."
},
{
"q": "A compiler?",
"o": [
"Translates source code to machine code",
"Draws images",
"Deletes files"
],
"a": 0,
"e": "It converts code before running."
},
{
"q": "Which is software?",
"o": [
"Web browser",
"Keyboard",
"Motherboard"
],
"a": 0,
"e": "A browser is a program."
},
{
"q": "Antivirus software?",
"o": [
"Detects and removes malware",
"Writes code",
"Builds networks"
],
"a": 0,
"e": "It scans for known threats."
},
{
"q": "Which application suits writing letters?",
"o": [
"Word processor",
"Calculator",
"Terminal"
],
"a": 0,
"e": "Word processors format text."
},
{
"q": "Who built the web at CERN?",
"o": [
"Tim Berners-Lee",
"Alan Turing",
"Bill Gates"
],
"a": 0,
"e": "Tim Berners-Lee invented the World Wide Web."
},
{
"q": "A thermometer with a mercury column is?",
"o": [
"Analog",
"Digital",
"Binary"
],
"a": 0,
"e": "It shows continuous values."
},
{
"q": "RAM is?",
"o": [
"Volatile working memory",
"Permanent storage",
"An input device"
],
"a": 0,
"e": "RAM is fast, temporary memory that loses data without power."
},
{
"q": "Which part is called the brain of the computer?",
"o": [
"CPU",
"Monitor",
"Mouse"
],
"a": 0,
"e": "The CPU executes instructions."
},
{
"q": "What is a byte?",
"o": [
"1 bit",
"8 bits",
"1,000 bits"
],
"a": 1,
"e": "A byte is eight bits."
},
{
"q": "The transistor replaced?",
"o": [
"Vacuum tubes",
"Keyboards",
"Floppies"
],
"a": 0,
"e": "Transistors were smaller and more reliable."
},
{
"q": "A router?",
"o": [
"Forwards packets between networks",
"Stores web pages",
"Prints"
],
"a": 0,
"e": "Routers connect networks."
},
{
"q": "Which language is mainly used for web page structure?",
"o": [
"HTML",
"Assembly",
"SQL"
],
"a": 0,
"e": "HTML defines page structure."
},
{
"q": "Computers in education help mainly with?",
"o": [
"E-learning and research",
"Removing teachers only",
"Nothing"
],
"a": 0,
"e": "They enable e-learning, research and digital resources."
},
{
"q": "The usual order of data processing is?",
"o": [
"Collection, processing, output",
"Output, collection, input",
"Storage only"
],
"a": 0,
"e": "Data is collected, processed and then presented."
}
],
"how-the-web-works": [
{
"q": "What does a browser send to a server?",
"o": [
"An HTTP request",
"A BIOS update",
"A print job"
],
"a": 0,
"e": "The browser requests a resource over HTTP."
},
{
"q": "What does DNS do?",
"o": [
"Maps names to IP addresses",
"Compresses images",
"Encrypts email"
],
"a": 0,
"e": "DNS resolves domain names."
}
],
"web-dev-setup": [
{
"q": "Which is a free code editor?",
"o": [
"VS Code",
"Photoshop",
"Excel"
],
"a": 0,
"e": "VS Code is free and popular."
},
{
"q": "Why use a local server extension?",
"o": [
"To preview pages with auto reload",
"To buy domains",
"To compile Windows"
],
"a": 0,
"e": "Live preview speeds up work."
}
],
"html-basics": [
{
"q": "Which tag holds the page's visible content?",
"o": [
"body",
"head",
"meta"
],
"a": 0,
"e": "The body holds visible content."
},
{
"q": "A heading of highest rank is?",
"o": [
"h1",
"h6",
"head"
],
"a": 0,
"e": "h1 is the main heading."
}
],
"html-forms-tables": [
{
"q": "Which attribute links a label to an input?",
"o": [
"for",
"href",
"src"
],
"a": 0,
"e": "label for matches the input id."
},
{
"q": "Which tag makes a table row?",
"o": [
"tr",
"td only",
"th only"
],
"a": 0,
"e": "tr is a table row."
}
],
"html-semantic-accessibility": [
{
"q": "Which is a semantic element?",
"o": [
"nav",
"div",
"span"
],
"a": 0,
"e": "nav describes its purpose."
},
{
"q": "Images should have?",
"o": [
"Alt text",
"A border",
"A caption only"
],
"a": 0,
"e": "Alt text helps screen readers."
}
],
"css-basics": [
{
"q": "Which property sets text colour?",
"o": [
"color",
"font-style",
"border"
],
"a": 0,
"e": "color sets text colour."
},
{
"q": "A class selector starts with?",
"o": [
".",
"#",
"@"
],
"a": 0,
"e": "Classes use a dot."
}
],
"css-box-model-layout": [
{
"q": "The box model order from inside out is?",
"o": [
"Content, padding, border, margin",
"Margin, content, border",
"Border, margin, content"
],
"a": 0,
"e": "Content, padding, border, margin."
},
{
"q": "position: absolute is relative to?",
"o": [
"Nearest positioned ancestor",
"Always the window",
"The footer"
],
"a": 0,
"e": "It uses the nearest positioned ancestor."
}
],
"css-flexbox": [
{
"q": "Which property turns on Flexbox?",
"o": [
"display: flex",
"flex: none",
"align: flex"
],
"a": 0,
"e": "display:flex on the container."
},
{
"q": "justify-content aligns items along?",
"o": [
"The main axis",
"Only vertically",
"Nothing"
],
"a": 0,
"e": "It aligns on the main axis."
}
],
"css-grid": [
{
"q": "Which property turns on Grid?",
"o": [
"display: grid",
"grid: on",
"layout: grid"
],
"a": 0,
"e": "display:grid on the container."
},
{
"q": "What does 1fr mean?",
"o": [
"One fraction of free space",
"One frame",
"One font ratio"
],
"a": 0,
"e": "fr is a fraction unit."
}
],
"responsive-design": [
{
"q": "Which meta tag helps mobile layouts?",
"o": [
"viewport",
"charset",
"author"
],
"a": 0,
"e": "The viewport meta tag controls scaling."
},
{
"q": "A media query tests?",
"o": [
"Screen conditions like width",
"Server speed",
"Password strength"
],
"a": 0,
"e": "It applies CSS by condition."
}
],
"css-variables-animations": [
{
"q": "How do you declare a CSS variable?",
"o": [
"--main-color: blue;",
"$main: blue;",
"var main = blue;"
],
"a": 0,
"e": "Custom properties start with --."
},
{
"q": "transition animates?",
"o": [
"Changes between states",
"Server requests",
"Images upload"
],
"a": 0,
"e": "It smooths property changes."
}
],
"javascript-basics": [
{
"q": "Which keyword declares a constant?",
"o": [
"const",
"var only",
"int"
],
"a": 0,
"e": "const makes a binding that is not reassigned."
},
{
"q": "=== checks?",
"o": [
"Value and type equality",
"Assignment",
"Only type"
],
"a": 0,
"e": "Strict equality."
}
],
"javascript-functions-arrays": [
{
"q": "Which method adds to the end of an array?",
"o": [
"push",
"pop",
"shift"
],
"a": 0,
"e": "push appends."
},
{
"q": "An arrow function looks like?",
"o": [
"(a) => a * 2",
"function => a",
"a -> a*2"
],
"a": 0,
"e": "Arrow syntax uses =>."
}
],
"javascript-dom": [
{
"q": "Which selects an element by CSS selector?",
"o": [
"querySelector",
"getFile",
"pickElement"
],
"a": 0,
"e": "document.querySelector."
},
{
"q": "textContent sets?",
"o": [
"The text of an element",
"The page URL",
"A cookie"
],
"a": 0,
"e": "It changes element text."
}
],
"javascript-events-forms": [
{
"q": "Which method attaches a click handler?",
"o": [
"addEventListener",
"openEvent",
"bindClick"
],
"a": 0,
"e": "addEventListener registers handlers."
},
{
"q": "event.preventDefault() does?",
"o": [
"Stops the default action",
"Deletes the element",
"Reloads"
],
"a": 0,
"e": "E.g. stops form submission."
}
],
"javascript-async-fetch-api": [
{
"q": "fetch returns a?",
"o": [
"Promise",
"Array",
"String"
],
"a": 0,
"e": "fetch returns a Promise."
},
{
"q": "await can be used inside?",
"o": [
"An async function",
"Any CSS file",
"HTML tags"
],
"a": 0,
"e": "await needs async context (or module top level)."
}
],
"javascript-es6-modules": [
{
"q": "Which keyword brings in another module?",
"o": [
"import",
"include",
"require only"
],
"a": 0,
"e": "ES modules use import."
},
{
"q": "Template literals use?",
"o": [
"Backticks",
"Single dots",
"Angle brackets"
],
"a": 0,
"e": "`text ${x}`."
}
],
"git-github-basics": [
{
"q": "Which command saves a snapshot?",
"o": [
"git commit",
"git copy",
"git paste"
],
"a": 0,
"e": "commit records a snapshot."
},
{
"q": "git add does?",
"o": [
"Stages changes",
"Deletes history",
"Pushes"
],
"a": 0,
"e": "It stages files."
}
],
"github-pages-hosting": [
{
"q": "A project site URL looks like?",
"o": [
"user.github.io/repo/",
"github.com/pages",
"repo.com"
],
"a": 0,
"e": "Project sites live under /repo/."
},
{
"q": "Why use relative paths?",
"o": [
"They work under /repo/",
"They are slower",
"They hide files"
],
"a": 0,
"e": "Root-absolute paths break on project sites."
}
],
"browser-devtools-debugging": [
{
"q": "Which tab shows network requests?",
"o": [
"Network",
"Elements only",
"Sources only"
],
"a": 0,
"e": "The Network tab lists requests."
},
{
"q": "console.log is used to?",
"o": [
"Print values for debugging",
"Install apps",
"Edit CSS files"
],
"a": 0,
"e": "It prints to the Console."
}
],
"web-security": [
{
"q": "Best defence against XSS?",
"o": [
"Output encoding",
"Bigger fonts",
"Short URLs"
],
"a": 0,
"e": "Treat input as data and encode on output."
},
{
"q": "HTTPS provides?",
"o": [
"Encrypted connection",
"Faster CPU",
"Free hosting"
],
"a": 0,
"e": "It encrypts traffic."
}
],
"web-performance-seo": [
{
"q": "Large unoptimised images mostly hurt?",
"o": [
"Load speed",
"Spelling",
"Colours"
],
"a": 0,
"e": "They slow page loads."
},
{
"q": "A page title should be?",
"o": [
"Unique and descriptive",
"Empty",
"Identical on all pages"
],
"a": 0,
"e": "It helps users and search engines."
}
],
"web-projects": [
{
"q": "Good first project?",
"o": [
"Personal portfolio",
"Operating system",
"Search engine"
],
"a": 0,
"e": "Small projects teach the basics."
},
{
"q": "Why host projects on GitHub Pages?",
"o": [
"Free and shareable",
"It compiles C",
"It edits video"
],
"a": 0,
"e": "Easy publishing."
}
],
"termux-install-fdroid": [
{
"q": "Recommended Termux sources?",
"o": [
"F-Droid or GitHub releases",
"Any random APK",
"Email attachments"
],
"a": 0,
"e": "Use trusted official sources."
},
{
"q": "Does Termux need root?",
"o": [
"No",
"Yes",
"Only on Samsung"
],
"a": 0,
"e": "It runs without root."
}
],
"termux-first-setup": [
{
"q": "First command after install?",
"o": [
"pkg update",
"rm -rf",
"reboot"
],
"a": 0,
"e": "Update package lists."
},
{
"q": "Which tool picks a mirror?",
"o": [
"termux-change-repo",
"apt-mirror",
"git clone"
],
"a": 0,
"e": "termux-change-repo selects mirrors."
}
],
"termux-basic-commands": [
{
"q": "Which prints the current directory?",
"o": [
"pwd",
"cd",
"mkdir"
],
"a": 0,
"e": "pwd."
},
{
"q": "ls -a shows?",
"o": [
"Hidden files too",
"Only folders",
"File sizes"
],
"a": 0,
"e": "-a includes dotfiles."
}
],
"termux-storage-access": [
{
"q": "Which command requests shared storage access?",
"o": [
"termux-setup-storage",
"pkg storage",
"mount sdcard"
],
"a": 0,
"e": "It creates ~/storage links."
},
{
"q": "Where does Termux keep its home?",
"o": [
"Private app data",
"SD card root",
"The cloud"
],
"a": 0,
"e": "Home is in the app's private directory."
}
],
"termux-pkg-package-manager": [
{
"q": "Install a package with?",
"o": [
"pkg install name",
"get name",
"add name"
],
"a": 0,
"e": "pkg install."
},
{
"q": "Search for a package with?",
"o": [
"pkg search",
"pkg find only",
"pkg hunt"
],
"a": 0,
"e": "pkg search term."
}
],
"termux-python-setup": [
{
"q": "Install Python with?",
"o": [
"pkg install python",
"apt python",
"pip python"
],
"a": 0,
"e": "pkg install python."
},
{
"q": "Why use a virtualenv?",
"o": [
"Isolate project packages",
"Speed Wi-Fi",
"Hide files"
],
"a": 0,
"e": "It keeps dependencies separate."
}
],
"termux-nodejs-setup": [
{
"q": "Check Node's version with?",
"o": [
"node -v",
"npm kill",
"pkg node"
],
"a": 0,
"e": "node -v."
},
{
"q": "npm is?",
"o": [
"Node's package manager",
"A text editor",
"A shell"
],
"a": 0,
"e": "npm manages JavaScript packages."
}
],
"termux-git-github": [
{
"q": "Clone a repo with?",
"o": [
"git clone URL",
"git copy URL",
"git get URL"
],
"a": 0,
"e": "git clone."
},
{
"q": "Safer way to authenticate to GitHub?",
"o": [
"SSH key or token",
"Share your password",
"Disable login"
],
"a": 0,
"e": "Use keys or tokens, not passwords."
}
],
"termux-editors": [
{
"q": "Which editor is easiest for beginners?",
"o": [
"nano",
"vim",
"emacs"
],
"a": 0,
"e": "nano shows its shortcuts."
},
{
"q": "How to quit vim without saving?",
"o": [
":q!",
"Ctrl+S",
"exit()"
],
"a": 0,
"e": ":q! quits and discards."
}
],
"termux-ssh-setup": [
{
"q": "Default Termux sshd port?",
"o": [
"8022",
"22",
"80"
],
"a": 0,
"e": "Termux sshd listens on 8022."
},
{
"q": "Safer SSH login?",
"o": [
"Keys instead of passwords",
"Empty password",
"Share the key"
],
"a": 0,
"e": "Key authentication is stronger."
}
],
"termux-tmux-multitasking": [
{
"q": "tmux lets you?",
"o": [
"Keep sessions and split panes",
"Edit photos",
"Format disks"
],
"a": 0,
"e": "It manages terminal sessions."
},
{
"q": "Default tmux prefix?",
"o": [
"Ctrl+b",
"Ctrl+z",
"Alt+t"
],
"a": 0,
"e": "Ctrl+b."
}
],
"termux-proot-distro": [
{
"q": "proot-distro runs Linux without?",
"o": [
"Root",
"Wi-Fi",
"Storage"
],
"a": 0,
"e": "It uses proot, no root needed."
},
{
"q": "Install tool for it?",
"o": [
"pkg install proot-distro",
"apt tux",
"pip proot"
],
"a": 0,
"e": "pkg install proot-distro."
}
],
"termux-customization": [
{
"q": "Which file sets extra keys?",
"o": [
"termux.properties",
"bash.png",
"motd.zip"
],
"a": 0,
"e": "~/.termux/termux.properties."
},
{
"q": "Reload settings with?",
"o": [
"termux-reload-settings",
"pkg reload",
"reboot only"
],
"a": 0,
"e": "termux-reload-settings."
}
],
"termux-shell-scripting": [
{
"q": "First line of a bash script?",
"o": [
"#!/usr/bin/env bash",
"<script>",
"import bash"
],
"a": 0,
"e": "The shebang selects the interpreter."
},
{
"q": "Make a script executable?",
"o": [
"chmod +x file",
"pkg run file",
"mv file"
],
"a": 0,
"e": "chmod +x."
}
],
"termux-api": [
{
"q": "Termux:API needs?",
"o": [
"The add-on app and the termux-api package",
"Root",
"A SIM card"
],
"a": 0,
"e": "Install both parts."
},
{
"q": "Which command shows battery status?",
"o": [
"termux-battery-status",
"pkg battery",
"bat --info"
],
"a": 0,
"e": "termux-battery-status."
}
],
"termux-web-server": [
{
"q": "Safest default for a local test server?",
"o": [
"Bind to 127.0.0.1",
"Open to the internet",
"Disable firewall"
],
"a": 0,
"e": "Local-only by default."
},
{
"q": "python3 -m http.server does?",
"o": [
"Serves the current folder",
"Installs Python",
"Builds apps"
],
"a": 0,
"e": "A simple static server."
}
],
"hidden-termux-tricks": [
{
"q": "Which setting helps long-running tasks?",
"o": [
"Wake lock",
"Dark mode",
"Screenshots"
],
"a": 0,
"e": "It stops the CPU sleeping."
},
{
"q": "Where are many tweaks configured?",
"o": [
"termux.properties",
"gallery",
"contacts"
],
"a": 0,
"e": "Config lives under ~/.termux."
}
],
"termux-backup-restore": [
{
"q": "A backup should be stored?",
"o": [
"Outside the app's private data",
"Only inside Termux",
"Nowhere"
],
"a": 0,
"e": "Keep copies elsewhere."
},
{
"q": "tar is used to?",
"o": [
"Archive files",
"Draw",
"Play music"
],
"a": 0,
"e": "tar creates archives."
}
],
"termux-troubleshooting": [
{
"q": "Repository errors are often fixed by?",
"o": [
"Changing mirrors and updating",
"Uninstalling Android",
"Deleting storage"
],
"a": 0,
"e": "Switch mirror then pkg update."
},
{
"q": "Where to check current known issues?",
"o": [
"Official Termux wiki",
"Random forums only",
"Nowhere"
],
"a": 0,
"e": "The wiki is authoritative."
}
],
"termux-security-privacy": [
{
"q": "Run scripts from strangers?",
"o": [
"Only after reading them",
"Always",
"Never read"
],
"a": 0,
"e": "Read before you run."
},
{
"q": "Use Termux tools only on?",
"o": [
"Systems you own or may test",
"Any network",
"Neighbours' Wi-Fi"
],
"a": 0,
"e": "Stay legal and ethical."
}
]
};
window.H404_NETPOOL=[{"q": "Which cycle describes how a computer works?", "o": ["Input, process, output", "Print, scan, copy", "Boot, burn, bake"], "a": 0, "e": "A computer takes input, processes it, stores data and produces output."}, {"q": "What is a byte?", "o": ["1 bit", "8 bits", "1,000 bits"], "a": 1, "e": "A byte is eight bits."}, {"q": "Which field uses computers for online transactions?", "o": ["Banking", "Only gaming", "None"], "a": 0, "e": "Banks rely on computers for accounts and payments."}, {"q": "Computers in education help mainly with?", "o": ["E-learning and research", "Removing teachers only", "Nothing"], "a": 0, "e": "They enable e-learning, research and digital resources."}, {"q": "Which part is called the brain of the computer?", "o": ["CPU", "Monitor", "Mouse"], "a": 0, "e": "The CPU executes instructions."}, {"q": "RAM is?", "o": ["Volatile working memory", "Permanent storage", "An input device"], "a": 0, "e": "RAM is fast, temporary memory that loses data without power."}, {"q": "Which is software?", "o": ["Web browser", "Keyboard", "Motherboard"], "a": 0, "e": "A browser is a program."}, {"q": "Which is hardware?", "o": ["SSD", "Windows", "Excel"], "a": 0, "e": "An SSD is a physical storage device."}, {"q": "Digital computers represent data using?", "o": ["Binary digits", "Continuous waves only", "Colours"], "a": 0, "e": "They use 0s and 1s."}, {"q": "A thermometer with a mercury column is?", "o": ["Analog", "Digital", "Binary"], "a": 0, "e": "It shows continuous values."}, {"q": "Which is the largest and most powerful type?", "o": ["Supercomputer", "Laptop", "Smartphone"], "a": 0, "e": "Supercomputers handle massive calculations."}, {"q": "A computer designed for one person is a?", "o": ["Personal computer", "Mainframe", "Cluster"], "a": 0, "e": "PCs are built for individual use."}, {"q": "First-generation computers used?", "o": ["Vacuum tubes", "Transistors", "Microprocessors"], "a": 0, "e": "Vacuum tubes powered the earliest machines."}, {"q": "Which technology marks the third generation?", "o": ["Integrated circuits", "Vacuum tubes", "Punch cards"], "a": 0, "e": "ICs replaced discrete transistors."}, {"q": "The usual order of data processing is?", "o": ["Collection, processing, output", "Output, collection, input", "Storage only"], "a": 0, "e": "Data is collected, processed and then presented."}, {"q": "Processed data with meaning is called?", "o": ["Information", "Noise", "Hardware"], "a": 0, "e": "Information is processed, useful data."}, {"q": "Which is an operating system?", "o": ["Linux", "Chrome extension", "Router"], "a": 0, "e": "Linux is an OS."}, {"q": "An OS manages?", "o": ["Memory, files and devices", "Only the screen", "Only the internet"], "a": 0, "e": "It coordinates hardware resources."}, {"q": "Which language is mainly used for web page structure?", "o": ["HTML", "Assembly", "SQL"], "a": 0, "e": "HTML defines page structure."}, {"q": "A compiler?", "o": ["Translates source code to machine code", "Draws images", "Deletes files"], "a": 0, "e": "It converts code before running."}, {"q": "What is debugging?", "o": ["Finding and fixing errors", "Writing documentation", "Installing apps"], "a": 0, "e": "Debugging removes bugs."}, {"q": "Source code is?", "o": ["Human-readable program text", "Hardware", "A network"], "a": 0, "e": "Programmers write source code."}, {"q": "A diamond in a flowchart shows?", "o": ["A decision", "Start", "Output"], "a": 0, "e": "Diamonds represent yes/no decisions."}, {"q": "An algorithm is?", "o": ["A finite set of steps", "A computer part", "A cable"], "a": 0, "e": "It solves a problem step by step."}, {"q": "Which is a spreadsheet application?", "o": ["Excel", "Paint", "Zip"], "a": 0, "e": "Spreadsheets hold tables and formulas."}, {"q": "Which application suits writing letters?", "o": ["Word processor", "Calculator", "Terminal"], "a": 0, "e": "Word processors format text."}, {"q": "The strip at the bottom of Windows showing open apps is the?", "o": ["Taskbar", "Ribbon", "Dock bar"], "a": 0, "e": "The taskbar lists running apps."}, {"q": "Where deleted files first go?", "o": ["Recycle Bin", "Control Panel", "Start Menu"], "a": 0, "e": "The Recycle Bin holds them until emptied."}, {"q": "Multimedia combines?", "o": ["Text, audio, images and video", "Only text", "Only cables"], "a": 0, "e": "It mixes several media types."}, {"q": "Which format is a common image format?", "o": ["JPEG", "MP3", "DOCX"], "a": 0, "e": "JPEG is an image format."}, {"q": "Who built the web at CERN?", "o": ["Tim Berners-Lee", "Alan Turing", "Bill Gates"], "a": 0, "e": "Tim Berners-Lee invented the World Wide Web."}, {"q": "The Internet is?", "o": ["A global network of networks", "One big computer", "A browser"], "a": 0, "e": "It connects many networks."}, {"q": "DNS converts?", "o": ["Names to IP addresses", "Files to images", "Voltage to light"], "a": 0, "e": "DNS resolves domain names."}, {"q": "Which layer model has 7 layers?", "o": ["OSI", "TCP/IP", "HTTP"], "a": 0, "e": "OSI has seven layers."}, {"q": "What does LAN stand for?", "o": ["Local Area Network", "Large Area Node", "Linked Access Network"], "a": 0, "e": "A LAN covers a small area."}, {"q": "A router?", "o": ["Forwards packets between networks", "Stores web pages", "Prints"], "a": 0, "e": "Routers connect networks."}, {"q": "An extranet is shared with?", "o": ["Trusted outside partners", "Everyone", "Nobody"], "a": 0, "e": "Extranets give selected outsiders access."}, {"q": "An intranet is?", "o": ["Private to an organisation", "Public", "A virus"], "a": 0, "e": "Intranets are internal."}, {"q": "Which is a mobile computer?", "o": ["Smartphone", "Desktop tower", "Server rack"], "a": 0, "e": "Smartphones are portable computers."}, {"q": "Mobile devices commonly use?", "o": ["Wireless connections", "Only Ethernet", "Dial-up only"], "a": 0, "e": "Wi-Fi and cellular networks."}, {"q": "E-commerce means?", "o": ["Buying and selling online", "Electric cars", "Email only"], "a": 0, "e": "It is online trade."}, {"q": "A common secure payment sign in the browser is?", "o": ["HTTPS", "FTP", "HTTP only"], "a": 0, "e": "HTTPS encrypts the connection."}, {"q": "MFA means?", "o": ["Multi-factor authentication", "Main file access", "Mobile firewall app"], "a": 0, "e": "It uses more than one proof of identity."}, {"q": "Best habit for passwords?", "o": ["Unique per site", "Reuse one", "Share them"], "a": 0, "e": "Reuse lets one breach spread."}, {"q": "Phishing tries to?", "o": ["Trick you into giving information", "Speed up the PC", "Update software"], "a": 0, "e": "It is social engineering."}, {"q": "Ransomware?", "o": ["Locks files and demands payment", "Cleans disks", "Boosts Wi-Fi"], "a": 0, "e": "Backups are the best defence."}, {"q": "Antivirus software?", "o": ["Detects and removes malware", "Writes code", "Builds networks"], "a": 0, "e": "It scans for known threats."}, {"q": "A virus spreads by?", "o": ["Attaching to files or programs", "Cooling fans", "Monitors"], "a": 0, "e": "It needs a host file."}, {"q": "Who builds software?", "o": ["Software developer", "Cable fitter only", "Accountant only"], "a": 0, "e": "Developers write programs."}, {"q": "Who protects systems from attacks?", "o": ["Security analyst", "Graphic artist only", "Cashier"], "a": 0, "e": "Security analysts defend systems."}, {"q": "ENIAC was an early?", "o": ["Electronic computer", "Phone", "Browser"], "a": 0, "e": "It was a pioneering electronic computer."}, {"q": "The transistor replaced?", "o": ["Vacuum tubes", "Keyboards", "Floppies"], "a": 0, "e": "Transistors were smaller and more reliable."}, {"q": "Who is called the first programmer?", "o": ["Ada Lovelace", "Linus Torvalds", "Steve Jobs"], "a": 0, "e": "She wrote an algorithm for the Analytical Engine."}, {"q": "Who started the Linux kernel?", "o": ["Linus Torvalds", "Dennis Ritchie", "Grace Hopper"], "a": 0, "e": "Torvalds began Linux in 1991."}, {"q": "HTTP stands for?", "o": ["HyperText Transfer Protocol", "High Text Transfer Port", "Home Tool Transfer Process"], "a": 0, "e": "It is the web protocol."}, {"q": "USB stands for?", "o": ["Universal Serial Bus", "United System Board", "Unified Storage Block"], "a": 0, "e": "A common connection standard."}];
