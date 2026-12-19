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
 ]
};
