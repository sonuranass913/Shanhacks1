import React, { useState, useEffect } from "react";

const ADMIN_EMAIL = "sonuranass913@gmail.com";
const ADMIN_PASS = "Indian@123";
const UPI_ID = "9321517566@ybl";
const WHATSAPP_NUM = "919321517566";

function generateUnlockCode(email, levelId) {
  const cleanEmail = (email || "").trim().toLowerCase();
  if (!cleanEmail) return "";
  const raw = `${cleanEmail}|LEVEL_${levelId}|SHANHACKS_2026_PRO`;
  let h1 = 0x811c9dc5;
  let h2 = 0x1b873593;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const part1 = Math.abs(h1).toString(36).toUpperCase().padStart(4, "X").slice(0, 4);
  const part2 = Math.abs(h2).toString(36).toUpperCase().padStart(4, "9").slice(0, 4);
  return `SHAN-${part1}-${part2}`;
}

const LEVELS_DATA = [
  {
    id: 1,
    free: true,
    defaultPrice: 0,
    badge: "Beginner",
    duration: "45 Mins",
    title: {
      en: "Level 1: Ethical Hacking & Cyber Fundamentals",
      hi: "Level 1: Ethical Hacking aur Cyber Basics"
    },
    subtitle: {
      en: "CIA Triad, Hacker Types, Legal Rules & Lab Setup",
      hi: "CIA Triad, Hackers ke Types, Cyber Laws aur Lab Setup"
    },
    chapters: [
      {
        id: "1.1",
        title: {
          en: "What is Ethical Hacking & Types of Hackers",
          hi: "Ethical Hacking Kya Hai aur Hackers ke Types"
        },
        paragraphs: {
          en: [
            "Ethical hacking is the authorized practice of testing computer systems and networks to find security weaknesses before malicious attackers exploit them.",
            "Hackers fall into three main categories: White Hat (legal security professionals with written permission), Black Hat (cybercriminals breaking laws), and Grey Hat (hackers probing systems without permission but without malicious intent)."
          ],
          hi: [
            "Ethical hacking ka matlab hai system owner ki written permission lekar network aur apps ki kamzoriyan dhoondhna, taaki criminal hackers unka galat fayda na utha sakein.",
            "Hackers mainly 3 types ke hote hain: White Hat (legal cybersecurity experts), Black Hat (illegal kaam karne wale cybercriminals), aur Grey Hat (jo bina permission check karte hain par nuksan nahi pahunchate)."
          ]
        },
        keyPoints: {
          en: [
            "Always obtain written authorization (Scope of Work) before testing any target.",
            "White Hat hackers follow responsible disclosure guidelines.",
            "Unauthorized scanning or login attempts are punishable under the IT Act."
          ],
          hi: [
            "Kisi bhi website ya network ko test karne se pehle written permission zaroori hai.",
            "White Hat hackers bug milne par company ko safely report karte hain.",
            "Bina permission port scan ya password attack karna IT Act ke tahat crime hai."
          ]
        },
        labCommand: "whoami && hostname && uname -a",
        labOutput: [
          "shanhacks-lab",
          "kali-sec-node",
          "Linux kali-sec-node 6.8.11-amd64 #1 SMP Kali"
        ]
      },
      {
        id: "1.2",
        title: {
          en: "The CIA Triad & Core Security Concepts",
          hi: "CIA Triad aur Cybersecurity ke Core Pillars"
        },
        paragraphs: {
          en: [
            "Every security control in cybersecurity is built around the CIA Triad: Confidentiality, Integrity, and Availability.",
            "Confidentiality ensures only authorized users read sensitive data using encryption. Integrity verifies data has not been altered using cryptographic hashes like SHA-256. Availability keeps servers online for genuine users."
          ],
          hi: [
            "Poori cybersecurity 3 main pillars par tiki hoti hai jise CIA Triad kehte hain: Confidentiality, Integrity, aur Availability.",
            "Confidentiality ka matlab hai data sirf authorized log padh sakein (Encryption). Integrity ka matlab hai beech mein koi data badal na sake (Hashing). Availability ka matlab hai server 24/7 chalu rahe."
          ]
        },
        keyPoints: {
          en: [
            "Confidentiality = Encryption & Access Control (AES-256, TLS).",
            "Integrity = File Hashing & Digital Signatures (SHA-256).",
            "Availability = Redundancy, Backups & DDoS Mitigation."
          ],
          hi: [
            "Confidentiality ko encryption aur strong passwords se bachaya jata hai.",
            "Integrity check karne ke liye SHA-256 hash ka use hota hai.",
            "Availability ke liye load balancers aur backups lagaye jate hain."
          ]
        },
        labCommand: "echo ShanHacks_Secure_File | sha256sum",
        labOutput: [
          "9f84c2a109e4b7d63c1a2e884f10b72c9d1e4a6f8b2c0d3e5f7a9b1c2d4e6f80  -"
        ]
      },
      {
        id: "1.3",
        title: {
          en: "5 Phases of Penetration Testing",
          hi: "Penetration Testing ke 5 Zaroori Steps"
        },
        paragraphs: {
          en: [
            "Professional penetration testers follow 5 structured phases: 1) Reconnaissance, 2) Scanning & Enumeration, 3) Gaining Access, 4) Maintaining Access, and 5) Covering Tracks & Reporting.",
            "Never skip documentation—a clear vulnerability report with step-by-step fixes is the primary deliverable clients pay for."
          ],
          hi: [
            "Professional ethical hackers 5 steps mein kaam karte hain: 1) Reconnaissance (info nikalna), 2) Scanning (ports check karna), 3) Gaining Access, 4) Maintaining Access, aur 5) Reporting.",
            "Client ko sabse zyada value clear Vulnerability Report aur fix steps se milti hai."
          ]
        },
        keyPoints: {
          en: [
            "Reconnaissance takes up nearly 40% of a real-world pentest.",
            "Never skip documentation—the final report is what clients pay for.",
            "VirtualBox or VMware with Kali Linux is the standard safe home lab."
          ],
          hi: [
            "Asli hacking mein 40% time sirf Reconnaissance mein lagta hai.",
            "Client ko sabse zyada value clear Vulnerability Report se milti hai.",
            "Practice hamesha VirtualBox ya VMware mein Kali Linux par hi karein."
          ]
        },
        labCommand: "curl -I https://example.com",
        labOutput: [
          "HTTP/2 200",
          "content-type: text/html; charset=UTF-8",
          "server: ECS (dcb/7F84)"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which hacker type works legally with written permission?",
          hi: "Kaunsa hacker written permission lekar legally kaam karta hai?"
        },
        options: {
          en: ["Black Hat", "White Hat", "Script Kiddie", "Hacktivist"],
          hi: ["Black Hat", "White Hat", "Script Kiddie", "Hacktivist"]
        },
        answer: 1,
        explanation: {
          en: "White Hat hackers are authorized professionals who help organizations fix flaws.",
          hi: "White Hat hackers legal experts hote hain jo companies ki security strong karte hain."
        }
      },
      {
        q: {
          en: "What does the letter I in CIA Triad stand for?",
          hi: "CIA Triad mein I ka kya matlab hai?"
        },
        options: {
          en: ["Internet", "Identity", "Integrity", "Intrusion"],
          hi: ["Internet", "Identity", "Integrity", "Intrusion"]
        },
        answer: 2,
        explanation: {
          en: "Integrity ensures data remains accurate and unaltered.",
          hi: "Integrity ensure karta hai ki data ke saath koi chhed-chhad na hui ho."
        }
      },
      {
        q: {
          en: "Which phase comes FIRST in ethical hacking?",
          hi: "Ethical hacking mein sabse PEHLA step kaunsa hota hai?"
        },
        options: {
          en: ["Scanning", "Reconnaissance", "Gaining Access", "Reporting"],
          hi: ["Scanning", "Reconnaissance", "Gaining Access", "Reporting"]
        },
        answer: 1,
        explanation: {
          en: "Reconnaissance (information gathering) is always the first phase.",
          hi: "Reconnaissance yani target ke baare mein jaankari ikattha karna pehla step hai."
        }
      },
      {
        q: {
          en: "Which Linux command verifies file integrity using hashes?",
          hi: "File ki integrity check karne ke liye kaunsa command use hota hai?"
        },
        options: {
          en: ["sha256sum", "ping", "mkdir", "cd"],
          hi: ["sha256sum", "ping", "mkdir", "cd"]
        },
        answer: 0,
        explanation: {
          en: "sha256sum computes a unique hash fingerprint to detect modifications.",
          hi: "sha256sum file ka unique fingerprint banata hai jisse badlav pakda jata hai."
        }
      },
      {
        q: {
          en: "What is mandatory before starting any penetration test?",
          hi: "Kisi bhi penetration test ko shuru karne se pehle kya zaroori hai?"
        },
        options: {
          en: ["Fast Wi-Fi", "Written Permission", "Dark Theme", "VPN Only"],
          hi: ["Fast Wi-Fi", "Written Permission", "Dark Theme", "VPN Only"]
        },
        answer: 1,
        explanation: {
          en: "Written authorization protects you legally and defines the exact testing scope.",
          hi: "Written permission aapko legal protection deti hai aur testing ki limit set karti hai."
        }
      }
    ]
  },
  {
    id: 2,
    free: true,
    defaultPrice: 0,
    badge: "Beginner",
    duration: "50 Mins",
    title: {
      en: "Level 2: Networking, IP & TCP/IP Protocols",
      hi: "Level 2: Networking, IP Address aur TCP/IP Protocols"
    },
    subtitle: {
      en: "IPv4/IPv6, Ports, DNS, HTTP/HTTPS & Packet Flow",
      hi: "IPv4/IPv6, Ports, DNS, HTTP/HTTPS aur Packet Flow"
    },
    chapters: [
      {
        id: "2.1",
        title: {
          en: "IP Addresses, Subnets & MAC Addresses",
          hi: "IP Address, Subnetting aur MAC Address"
        },
        paragraphs: {
          en: [
            "Every device on a network uses two main identifiers: a physical MAC address burned into the network adapter and a logical IP address assigned by the router or ISP.",
            "Private IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) run inside local Wi-Fi networks, while Public IPs route traffic across the global internet via NAT."
          ],
          hi: [
            "Network par har device ke 2 addresses hote hain: ek physical MAC address (jo hardware mein fix hota hai) aur doosra logical IP address (jo router ya ISP deta hai).",
            "Ghar aur office ke andar Private IP (jaise 192.168.1.x) chalta hai, aur bahar internet par Public IP kaam karta hai."
          ]
        },
        keyPoints: {
          en: [
            "127.0.0.1 is the loopback address (localhost) pointing to your own machine.",
            "MAC addresses are 48-bit hexadecimal values (e.g., 00:1A:2B:3C:4D:5E).",
            "NAT translates private internal IPs into a single public IP."
          ],
          hi: [
            "127.0.0.1 ko localhost kehte hain jo aapke khud ke computer ko point karta hai.",
            "MAC address 48-bit ka hota hai aur local LAN mein device pehchanta hai.",
            "NAT technology ghar ke kai devices ko ek Public IP se internet chalane deti hai."
          ]
        },
        labCommand: "ip a || ifconfig",
        labOutput: [
          "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST> mtu 1500",
          "inet 192.168.1.42  netmask 255.255.255.0  broadcast 192.168.1.255"
        ]
      },
      {
        id: "2.2",
        title: {
          en: "Essential Network Ports & Protocols",
          hi: "Zaroori Network Ports aur Protocols"
        },
        paragraphs: {
          en: [
            "There are 65,535 TCP and UDP ports on a computer. Ports act like numbered doors through which specific services communicate.",
            "Must-know ports: Port 21 (FTP), Port 22 (SSH), Port 25 (SMTP), Port 53 (DNS), Port 80 (HTTP), Port 443 (HTTPS), Port 445 (SMB), and Port 3306 (MySQL)."
          ],
          hi: [
            "Computer mein total 65,535 ports hote hain jo darwazon ki tarah kaam karte hain. Har service ek fix port par chalti hai.",
            "Sabse zaroori ports: 21 (FTP), 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 445 (Windows SMB), aur 3306 (MySQL database)."
          ]
        },
        keyPoints: {
          en: [
            "TCP uses a 3-way handshake (SYN -> SYN-ACK -> ACK) for reliable delivery.",
            "UDP is faster and connectionless (used in DNS, gaming, and streaming).",
            "Port 443 encrypts web traffic using TLS/SSL certificates."
          ],
          hi: [
            "TCP reliable connection ke liye 3-way handshake (SYN, SYN-ACK, ACK) karta hai.",
            "UDP fast hota hai aur DNS ya live streaming mein use hota hai.",
            "Port 443 par HTTPS chalta hai jo data ko encrypt rakhta hai."
          ]
        },
        labCommand: "ss -tuln",
        labOutput: [
          "Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port",
          "tcp   LISTEN 0      128          0.0.0.0:22        0.0.0.0:*",
          "tcp   LISTEN 0      511          0.0.0.0:443       0.0.0.0:*"
        ]
      },
      {
        id: "2.3",
        title: {
          en: "DNS Resolution & Packet Tracing",
          hi: "DNS Kaise Kaam Karta Hai aur Packet Tracing"
        },
        paragraphs: {
          en: [
            "DNS (Domain Name System) acts like the phonebook of the internet, translating human-readable domain names into server IP addresses.",
            "Using tools like dig and nslookup, security analysts inspect A records, MX (mail) records, and NS (nameserver) records."
          ],
          hi: [
            "DNS internet ki phonebook hai jo domain naam (jaise google.com) ko IP address mein badalta hai.",
            "dig aur nslookup commands se aap kisi domain ke A records, Mail (MX) servers, aur Nameservers ki jaankari nikal sakte hain."
          ]
        },
        keyPoints: {
          en: [
            "A Record maps a domain to an IPv4 address; AAAA maps to IPv6.",
            "MX Records reveal which email provider a company uses.",
            "DNS cache poisoning redirects users to fake phishing servers."
          ],
          hi: [
            "A Record domain ko IPv4 address se jodta hai.",
            "MX Record batata hai ki company ka email server kaunsa hai.",
            "DNS spoofing attack mein user ko nakli website par bhej diya jata hai."
          ]
        },
        labCommand: "nslookup example.com",
        labOutput: [
          "Server:  8.8.8.8",
          "Address: 8.8.8.8#53",
          "Name:    example.com",
          "Address: 93.184.216.34"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which port is used for secure HTTPS web traffic?",
          hi: "Secure HTTPS web traffic ke liye kaunsa port use hota hai?"
        },
        options: {
          en: ["Port 21", "Port 80", "Port 443", "Port 22"],
          hi: ["Port 21", "Port 80", "Port 443", "Port 22"]
        },
        answer: 2,
        explanation: {
          en: "Port 443 is the standard port for encrypted HTTPS connections.",
          hi: "Port 443 encrypted HTTPS traffic ke liye standard port hai."
        }
      },
      {
        q: {
          en: "What is the correct order of the TCP 3-way handshake?",
          hi: "TCP 3-way handshake ka sahi sequence kya hai?"
        },
        options: {
          en: ["ACK -> SYN -> FIN", "SYN -> SYN-ACK -> ACK", "SYN -> ACK -> RST", "FIN -> ACK -> SYN"],
          hi: ["ACK -> SYN -> FIN", "SYN -> SYN-ACK -> ACK", "SYN -> ACK -> RST", "FIN -> ACK -> SYN"]
        },
        answer: 1,
        explanation: {
          en: "Client sends SYN, server replies SYN-ACK, and client confirms with ACK.",
          hi: "Client SYN bhejta hai, server SYN-ACK deta hai, aur client ACK se confirm karta hai."
        }
      },
      {
        q: {
          en: "Which IP address represents localhost?",
          hi: "Localhost ko kaunsa IP address represent karta hai?"
        },
        options: {
          en: ["192.168.1.1", "8.8.8.8", "127.0.0.1", "255.255.255.0"],
          hi: ["192.168.1.1", "8.8.8.8", "127.0.0.1", "255.255.255.0"]
        },
        answer: 2,
        explanation: {
          en: "127.0.0.1 is the loopback IP pointing back to your own device.",
          hi: "127.0.0.1 loopback IP hai jo aapke apne system ko point karta hai."
        }
      },
      {
        q: {
          en: "How many total TCP ports exist on a computer?",
          hi: "Ek computer mein total kitne TCP ports hote hain?"
        },
        options: {
          en: ["1,024", "8,080", "65,535", "32,768"],
          hi: ["1,024", "8,080", "65,535", "32,768"]
        },
        answer: 2,
        explanation: {
          en: "Ports are 16-bit numbers ranging from 0 to 65,535.",
          hi: "Ports 16-bit numbers hote hain jo 0 se 65,535 tak hote hain."
        }
      },
      {
        q: {
          en: "Which DNS record identifies mail servers for a domain?",
          hi: "Kaunsa DNS record domain ke mail servers batata hai?"
        },
        options: {
          en: ["A Record", "MX Record", "CNAME", "TXT Record"],
          hi: ["A Record", "MX Record", "CNAME", "TXT Record"]
        },
        answer: 1,
        explanation: {
          en: "MX (Mail Exchange) records route emails to the domain mail server.",
          hi: "MX (Mail Exchange) record domain ke email server ka pata batata hai."
        }
      }
    ]
  },
  {
    id: 3,
    free: true,
    defaultPrice: 0,
    badge: "Beginner",
    duration: "60 Mins",
    title: {
      en: "Level 3: Linux Command Line for Hackers",
      hi: "Level 3: Hackers ke Liye Linux Command Line"
    },
    subtitle: {
      en: "Kali Linux File System, Permissions, Bash & Grep",
      hi: "Kali Linux File System, Permissions, Bash aur Grep"
    },
    chapters: [
      {
        id: "3.1",
        title: {
          en: "Linux Directory Structure & Navigation",
          hi: "Linux Directory Structure aur Terminal Navigation"
        },
        paragraphs: {
          en: [
            "Over 90% of cloud servers and security tools run on Linux. Unlike Windows drive letters (C:, D:), Linux starts from a single root directory (/).",
            "Key directories every hacker must know: /etc (system config & password hashes), /var/log (server logs), /tmp (temporary folder), /home (user folders), and /root (admin home)."
          ],
          hi: [
            "Duniya ke 90% se zyada servers aur hacking tools Linux par chalte hain. Windows ke C: drive ki jagah Linux mein sab kuch root (/) se shuru hota hai.",
            "Zaroori folders: /etc (config files), /var/log (system logs), /tmp (temporary files), /home (users), aur /root (super admin folder)."
          ]
        },
        keyPoints: {
          en: [
            "pwd prints your current directory; ls -la shows hidden files starting with a dot.",
            "/etc/passwd stores user account info; /etc/shadow stores hashed passwords.",
            "Use Tab key to auto-complete long filenames and commands."
          ],
          hi: [
            "pwd aapka current folder dikhata hai; ls -la hidden files bhi dikhata hai.",
            "/etc/passwd mein user list hoti hai aur /etc/shadow mein password hashes.",
            "Terminal mein Tab dabane se command ya file naam auto-complete ho jata hai."
          ]
        },
        labCommand: "ls -la /etc/passwd /etc/hosts",
        labOutput: [
          "-rw-r--r-- 1 root root  221 Dec 10 09:12 /etc/hosts",
          "-rw-r--r-- 1 root root 1842 Dec 10 09:12 /etc/passwd"
        ]
      },
      {
        id: "3.2",
        title: {
          en: "Linux File Permissions (chmod & chown)",
          hi: "Linux File Permissions (chmod aur chown)"
        },
        paragraphs: {
          en: [
            "Linux protects files with three permission types: Read (r = 4), Write (w = 2), and Execute (x = 1), applied to Owner, Group, and Others.",
            "For example, chmod 755 script.sh gives the owner full rwx (4+2+1=7) rights, while group and others get r-x (4+1=5) read and execute rights."
          ],
          hi: [
            "Linux mein har file par 3 permissions hoti hain: Read (r = 4), Write (w = 2), aur Execute (x = 1), jo Owner, Group, aur Others par lagti hain.",
            "Jaise chmod 755 script.sh ka matlab hai owner ko full (7) rights aur baaki logon ko read+execute (5) rights milte hain."
          ]
        },
        keyPoints: {
          en: [
            "r = 4, w = 2, x = 1. Add them up for each user tier.",
            "chmod +x tool.sh makes a downloaded script executable.",
            "Never set chmod 777 on sensitive server scripts."
          ],
          hi: [
            "r = 4, w = 2, x = 1 hota hai—inko jod kar number banta hai.",
            "chmod +x file.sh se kisi bhi script ko run karne layak banaya jata hai.",
            "Important files par kabhi chmod 777 nahi lagana chahiye."
          ]
        },
        labCommand: "touch recon.sh && chmod 750 recon.sh && ls -l recon.sh",
        labOutput: [
          "-rwxr-x--- 1 shanhacks shanhacks 0 Dec 15 08:15 recon.sh"
        ]
      },
      {
        id: "3.3",
        title: {
          en: "Text Filtering with grep, awk & Pipes",
          hi: "grep, awk aur Pipes se Data Filter Karna"
        },
        paragraphs: {
          en: [
            "When scanning networks or reading gigabytes of logs, hackers chain commands using the pipe symbol (|). Pipes send the output of one command directly into another.",
            "Combining cat, grep, sort, and uniq lets you extract emails, IP addresses, or error codes from massive wordlists in milliseconds."
          ],
          hi: [
            "Bade server logs ya wordlists mein se kaam ka data nikalne ke liye hackers pipe symbol (|) ka use karte hain, jo ek command ka output doosre mein bhejta hai.",
            "grep, sort, aur uniq commands milakar aap seconds mein hidden passwords, IPs ya URLs filter kar sakte hain."
          ]
        },
        keyPoints: {
          en: [
            "grep -i searches case-insensitively; grep -rn searches recursively inside folders.",
            "Use > to overwrite a file and >> to append output without erasing.",
            "sort -u removes duplicate lines cleanly."
          ],
          hi: [
            "grep -i capital aur small letters dono ko ek saath dhoondhta hai.",
            "> file ko overwrite karta hai jabki >> neeche nayi line jodta hai.",
            "sort -u duplicate lines ko hata kar clean list banata hai."
          ]
        },
        labCommand: "grep -E 'root|shanhacks' /etc/passwd | cut -d: -f1,7",
        labOutput: [
          "root:/bin/bash",
          "shanhacks:/usr/bin/zsh"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "What numeric value does Read + Write + Execute equal in chmod?",
          hi: "chmod mein Read + Write + Execute ka total number kya hota hai?"
        },
        options: {
          en: ["5", "6", "7", "9"],
          hi: ["5", "6", "7", "9"]
        },
        answer: 2,
        explanation: {
          en: "Read (4) + Write (2) + Execute (1) = 7.",
          hi: "Read (4) + Write (2) + Execute (1) = 7 hota hai."
        }
      },
      {
        q: {
          en: "Which directory stores Linux configuration files like passwd?",
          hi: "Linux mein passwd jaisi config files kis folder mein hoti hain?"
        },
        options: {
          en: ["/bin", "/etc", "/var", "/boot"],
          hi: ["/bin", "/etc", "/var", "/boot"]
        },
        answer: 1,
        explanation: {
          en: "/etc holds system-wide configuration files.",
          hi: "/etc folder mein system ki sabhi main configuration files hoti hain."
        }
      },
      {
        q: {
          en: "Which command lists all files including hidden dot-files?",
          hi: "Kaunsa command hidden dot-files ko bhi dikhata hai?"
        },
        options: {
          en: ["ls -la", "pwd", "cd ..", "mkdir -p"],
          hi: ["ls -la", "pwd", "cd ..", "mkdir -p"]
        },
        answer: 0,
        explanation: {
          en: "ls -la shows detailed permissions and hidden files starting with a period.",
          hi: "ls -la permissions ke saath dot (.) se shuru hone wali hidden files bhi dikhata hai."
        }
      },
      {
        q: {
          en: "What does the pipe symbol (|) do in Linux?",
          hi: "Linux terminal mein pipe symbol (|) kya kaam karta hai?"
        },
        options: {
          en: ["Deletes a file", "Sends output of one command into another", "Restarts Linux", "Downloads a webpage"],
          hi: ["File delete karta hai", "Ek command ka output doosre mein bhejta hai", "Linux restart karta hai", "Webpage download karta hai"]
        },
        answer: 1,
        explanation: {
          en: "Pipes chain commands together so output flows directly to the next filter.",
          hi: "Pipe ek command ke result ko seedha agle command ke input mein bhej deta hai."
        }
      },
      {
        q: {
          en: "Which operator appends output to a file without overwriting it?",
          hi: "Bina purana data mitaye file mein text jodne ke liye kaunsa operator use hota hai?"
        },
        options: {
          en: [">", ">>", "<", "&&"],
          hi: [">", ">>", "<", "&&"]
        },
        answer: 1,
        explanation: {
          en: ">> appends to the end of a file, whereas > overwrites the file.",
          hi: ">> file ke end mein data jodta hai, jabki > purana data mita deta hai."
        }
      }
    ]
  },
  {
    id: 4,
    free: true,
    defaultPrice: 0,
    badge: "Intermediate",
    duration: "55 Mins",
    title: {
      en: "Level 4: Reconnaissance & OSINT Mastery",
      hi: "Level 4: Reconnaissance aur OSINT Mastery"
    },
    subtitle: {
      en: "Passive vs Active Recon, Google Dorking & Subdomains",
      hi: "Passive vs Active Recon, Google Dorking aur Subdomain Hunting"
    },
    chapters: [
      {
        id: "4.1",
        title: {
          en: "Passive vs Active Information Gathering",
          hi: "Passive aur Active Information Gathering mein Farq"
        },
        paragraphs: {
          en: [
            "Passive Reconnaissance collects intelligence from public sources (WHOIS, SSL certificate logs, search engines) without sending a single packet directly to the target server.",
            "Active Reconnaissance interacts directly with target systems using port scanners or directory brute-forcers, which can trigger firewalls."
          ],
          hi: [
            "Passive Reconnaissance mein target server ko bina touch kiye public websites (WHOIS, Google, SSL logs) se info nikali jati hai.",
            "Active Reconnaissance mein seedha target server par packets bheje jate hain, jisse firewall logs mein entry ban sakti hai."
          ]
        },
        keyPoints: {
          en: [
            "Start with Passive OSINT to stay completely stealthy.",
            "crt.sh reveals hidden subdomains from public SSL/TLS certificates.",
            "WHOIS shows registrar details, registration dates, and name servers."
          ],
          hi: [
            "Hamesha pehle Passive OSINT karein taaki target ko alert na mile.",
            "crt.sh website se kisi bhi company ke SSL certificates aur subdomains mil jate hain.",
            "WHOIS se domain owner aur registration date ka pata chalta hai."
          ]
        },
        labCommand: "whois example.com | head -n 5",
        labOutput: [
          "Domain Name: EXAMPLE.COM",
          "Registry Domain ID: 2336799_DOMAIN_COM-VRSN",
          "Registrar WHOIS Server: whois.iana.org",
          "Creation Date: 1995-08-14T04:00:00Z"
        ]
      },
      {
        id: "4.2",
        title: {
          en: "Google Dorking for Security Analysts",
          hi: "Security Analysts ke Liye Google Dorking"
        },
        paragraphs: {
          en: [
            "Google Dorking uses advanced search operators to uncover exposed dashboards, misconfigured cloud buckets, and accidental sensitive documents indexed by search engines.",
            "Common operators: site: (restrict to domain), filetype: (pdf, env, log, sql), inurl: (admin, login, backup), and intitle: (index of)."
          ],
          hi: [
            "Google Dorking mein special search operators ka use karke galti se public hui sensitive files, admin panels aur open directories dhoondhi jati hain.",
            "Main operators: site: (specific website), filetype: (pdf, sql, log), inurl: (admin, login), aur intitle: (index of)."
          ]
        },
        keyPoints: {
          en: [
            "site:target.com filetype:pdf finds all public PDF reports on a domain.",
            "intitle:index of exposes open directory listings on misconfigured servers.",
            "Report exposed sensitive files responsibly to the site owner."
          ],
          hi: [
            "site:target.com filetype:pdf se domain ki saari public PDF files mil jati hain.",
            "intitle:index of se open server folders dikh jate hain.",
            "Agar koi sensitive file public mile toh turant company ko report karein."
          ]
        },
        labCommand: "echo 'site:example.com inurl:admin OR filetype:log'",
        labOutput: [
          "site:example.com inurl:admin OR filetype:log"
        ]
      },
      {
        id: "4.3",
        title: {
          en: "Subdomain Enumeration & Attack Surface Mapping",
          hi: "Subdomain Enumeration aur Attack Surface Mapping"
        },
        paragraphs: {
          en: [
            "Main domains (example.com) are usually heavily hardened, while forgotten subdomains (dev.example.com, staging.example.com) often run outdated software with critical bugs.",
            "Bug bounty hunters map all subdomains first to find hidden login portals and staging APIs."
          ],
          hi: [
            "Main website (example.com) aksar bahut secure hoti hai, lekin purane subdomains (jaise dev.example.com ya staging.example.com) par purana code aur bugs mil jate hain.",
            "Bug bounty hunters sabse pehle saare subdomains ki list nikalte hain taaki kamzor entry points mil sakein."
          ]
        },
        keyPoints: {
          en: [
            "Subdomains expand your legal testing surface dramatically.",
            "Check HTTP status codes (200 OK, 403 Forbidden, 404 Not Found) across subdomains.",
            "404 on a subdomain pointing to an unclaimed cloud service can indicate Subdomain Takeover."
          ],
          hi: [
            "Subdomains dhoondhne se bug milne ke chances kai guna badh jate hain.",
            "Har subdomain ka HTTP status code (200, 403, 404) check karna zaroori hai.",
            "Unclaimed cloud service par 404 dikhne par Subdomain Takeover bug ho sakta hai."
          ]
        },
        labCommand: "curl -s 'https://crt.sh/?q=%25.example.com&output=json' | head -c 120",
        labOutput: [
          "[{'issuer_ca_id':185752,'common_name':'www.example.com'}]"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which recon method gathers data without sending packets to the target?",
          hi: "Kaunse recon mein target server par seedha packet nahi bheja jata?"
        },
        options: {
          en: ["Active Recon", "Passive Recon", "SYN Flood", "Brute Force"],
          hi: ["Active Recon", "Passive Recon", "SYN Flood", "Brute Force"]
        },
        answer: 1,
        explanation: {
          en: "Passive Recon uses third-party public sources without touching the target.",
          hi: "Passive Recon sirf public sources ka use karta hai aur target ko touch nahi karta."
        }
      },
      {
        q: {
          en: "Which Google Dork operator searches only within a specific domain?",
          hi: "Kaunsa Google Dork operator sirf ek specific domain ke andar search karta hai?"
        },
        options: {
          en: ["inurl:", "filetype:", "site:", "cache:"],
          hi: ["inurl:", "filetype:", "site:", "cache:"]
        },
        answer: 2,
        explanation: {
          en: "site:example.com limits all search results to example.com.",
          hi: "site:example.com search results ko sirf us domain tak limit kar deta hai."
        }
      },
      {
        q: {
          en: "Which public website logs SSL/TLS certificates for subdomain discovery?",
          hi: "SSL certificates se subdomains dhoondhne ke liye kaunsi website famous hai?"
        },
        options: {
          en: ["crt.sh", "canva.com", "w3schools.com", "speedtest.net"],
          hi: ["crt.sh", "canva.com", "w3schools.com", "speedtest.net"]
        },
        answer: 0,
        explanation: {
          en: "crt.sh indexes Certificate Transparency logs containing subdomain names.",
          hi: "crt.sh Certificate Transparency logs se sabhi registered subdomains dikha deta hai."
        }
      },
      {
        q: {
          en: "Why do hackers target dev or staging subdomains?",
          hi: "Hackers aksar dev ya staging subdomains ko kyun check karte hain?"
        },
        options: {
          en: ["They have better graphics", "They often have weaker security and debug mode on", "They never use HTTPS", "They are free"],
          hi: ["Unke graphics ache hote hain", "Unpar security kamzor aur debug mode on rehta hai", "Unpar HTTPS nahi hota", "Woh free hote hain"]
        },
        answer: 1,
        explanation: {
          en: "Staging servers frequently lack production firewalls and expose debug endpoints.",
          hi: "Staging servers par aksar production jaisi tight security nahi hoti."
        }
      },
      {
        q: {
          en: "What does WHOIS lookup reveal?",
          hi: "WHOIS lookup se kya jaankari milti hai?"
        },
        options: {
          en: ["Admin password", "Domain registrar, creation date & nameservers", "User credit cards", "Wi-Fi PIN"],
          hi: ["Admin password", "Domain registrar, creation date aur nameservers", "Credit card numbers", "Wi-Fi PIN"]
        },
        answer: 1,
        explanation: {
          en: "WHOIS queries domain registration databases for ownership and DNS details.",
          hi: "WHOIS domain registration records se registrar aur nameserver info nikalta hai."
        }
      }
    ]
  },
  {
    id: 5,
    free: false,
    defaultPrice: 299,
    badge: "Pro Module",
    duration: "1.5 Hours",
    title: {
      en: "Level 5: Web Application Security & OWASP Top 10",
      hi: "Level 5: Web Application Security aur OWASP Top 10"
    },
    subtitle: {
      en: "SQL Injection, XSS, CSRF, IDOR & Burp Suite Basics",
      hi: "SQL Injection, XSS, CSRF, IDOR aur Burp Suite Basics"
    },
    chapters: [
      {
        id: "5.1",
        title: {
          en: "SQL Injection (SQLi) Mechanics & Defense",
          hi: "SQL Injection (SQLi) Kaise Kaam Karta Hai aur Bachav"
        },
        paragraphs: {
          en: [
            "SQL Injection occurs when untrusted user input is concatenated directly into a database query without sanitization. Attackers can bypass login forms or extract database tables.",
            "The gold-standard defense against SQLi is using Parameterized Queries (Prepared Statements), which treat user input strictly as data rather than executable SQL code."
          ],
          hi: [
            "SQL Injection tab hota hai jab user ke input ko bina filter kiye seedha database query mein jod diya jata hai. Isse attacker login bypass ya poora database dump kar sakta hai.",
            "Isse bachne ka sabse pakka tarika Parameterized Queries (Prepared Statements) ka use karna hai."
          ]
        },
        keyPoints: {
          en: [
            "Never concatenate raw strings into SQL queries.",
            "Prepared statements separate SQL structure from user parameters.",
            "Error-based, Boolean-blind, and Time-based are the 3 main SQLi types."
          ],
          hi: [
            "SQL query mein kabhi bhi user input ko seedha string jodkar na daalein.",
            "Prepared statements input ko code ki jagah sirf plain data maante hain.",
            "Error-based, Blind, aur Time-based SQLi ke 3 main types hain."
          ]
        },
        labCommand: "sqlmap -u 'http://testphp.vulnweb.com/listproducts.php?cat=1' --batch --banner",
        labOutput: [
          "[INFO] the back-end DBMS is MySQL",
          "web application technology: Nginx 1.19.0, PHP 5.6.40",
          "back-end DBMS: MySQL >= 5.0.12"
        ]
      },
      {
        id: "5.2",
        title: {
          en: "Cross-Site Scripting (XSS) & Cookie Theft",
          hi: "Cross-Site Scripting (XSS) aur Session Hijacking"
        },
        paragraphs: {
          en: [
            "XSS allows an attacker to inject malicious JavaScript into a trusted website viewed by other users. Stored XSS saves the payload inside a database and executes for every visitor.",
            "Defenses include HTML output encoding, Content-Security-Policy (CSP) headers, and HttpOnly flags on session cookies."
          ],
          hi: [
            "XSS mein attacker kisi trusted website par malicious JavaScript code inject kar deta hai jo doosre users ke browser mein run hota hai. Stored XSS database mein save hokar har visitor par chalta hai.",
            "Isse bachne ke liye Output Encoding, CSP header, aur cookies par HttpOnly flag lagana zaroori hai."
          ]
        },
        keyPoints: {
          en: [
            "Stored XSS is higher severity because it affects every user who loads the page.",
            "HttpOnly cookies cannot be read via document.cookie in JavaScript.",
            "Sanitize HTML input using libraries like DOMPurify."
          ],
          hi: [
            "Stored XSS zyada khatarnak hota hai kyunki woh har visitor ke browser mein chalta hai.",
            "HttpOnly flag lagne ke baad JavaScript se session cookie chori nahi ho sakti.",
            "User input ko render karne se pehle sanitize aur encode karein."
          ]
        },
        labCommand: "echo '<script>alert(1)</script>'",
        labOutput: [
          "<script>alert(1)</script>"
        ]
      },
      {
        id: "5.3",
        title: {
          en: "IDOR (Broken Access Control) & Burp Suite Proxy",
          hi: "IDOR Bug aur Burp Suite se Request Intercept Karna"
        },
        paragraphs: {
          en: [
            "Insecure Direct Object Reference (IDOR) is the #1 bug in OWASP Top 10. It happens when an API lets you view another user invoice or profile simply by changing an ID parameter without verifying ownership.",
            "Burp Suite sits between your browser and the server as an intercepting proxy, allowing you to inspect and modify HTTP requests in real time."
          ],
          hi: [
            "IDOR (Broken Access Control) OWASP Top 10 ka #1 bug hai. Jab URL ya API mein sirf ID badalne (jaise id=102 ko id=103 karne) se doosre user ka data khul jaye, toh wahan IDOR hota hai.",
            "Burp Suite browser aur server ke beech proxy bankar har HTTP request ko rokne aur edit karne ki power deta hai."
          ]
        },
        keyPoints: {
          en: [
            "Always enforce server-side authorization checks on every object ID.",
            "Use random UUIDs instead of predictable sequential numbers (1, 2, 3).",
            "Burp Repeater lets you replay and tweak HTTP requests rapidly."
          ],
          hi: [
            "Server ko har request par check karna chahiye ki user us data ka owner hai ya nahi.",
            "1, 2, 3 ki jagah random UUIDs use karne se ID guess karna mushkil hota hai.",
            "Burp Repeater se ek hi request ko baar-baar modify karke test kiya jata hai."
          ]
        },
        labCommand: "curl -s -X GET 'https://api.example.local/v1/profile?user_id=1002'",
        labOutput: [
          "{'status':'403 Forbidden','error':'Access denied: user_id mismatch'}"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "What is the most effective defense against SQL Injection?",
          hi: "SQL Injection se bachne ka sabse effective tarika kaunsa hai?"
        },
        options: {
          en: ["Hiding the login page", "Parameterized Queries (Prepared Statements)", "Using Dark Mode", "Changing port 80"],
          hi: ["Login page chhupana", "Parameterized Queries (Prepared Statements)", "Dark Mode lagana", "Port 80 badalna"]
        },
        answer: 1,
        explanation: {
          en: "Prepared statements separate SQL code from user data so input cannot alter query logic.",
          hi: "Prepared statements SQL code aur user data ko alag rakhte hain."
        }
      },
      {
        q: {
          en: "Which cookie flag prevents JavaScript from accessing session tokens via XSS?",
          hi: "Kaunsa cookie flag XSS ke zariye JavaScript ko cookie padhne se rokta hai?"
        },
        options: {
          en: ["SameSite", "HttpOnly", "Expires", "Domain"],
          hi: ["SameSite", "HttpOnly", "Expires", "Domain"]
        },
        answer: 1,
        explanation: {
          en: "HttpOnly blocks document.cookie access from client-side scripts.",
          hi: "HttpOnly flag lagne par client-side JavaScript cookie read nahi kar sakti."
        }
      },
      {
        q: {
          en: "Changing /invoice?id=501 to /invoice?id=502 to view another bill is:",
          hi: "/invoice?id=501 ko 502 karke kisi aur ka bill dekhna kaunsa bug hai?"
        },
        options: {
          en: ["DDoS", "IDOR (Broken Access Control)", "Buffer Overflow", "ARP Spoofing"],
          hi: ["DDoS", "IDOR (Broken Access Control)", "Buffer Overflow", "ARP Spoofing"]
        },
        answer: 1,
        explanation: {
          en: "IDOR occurs when access controls fail to verify object ownership.",
          hi: "IDOR tab hota hai jab server verify nahi karta ki user us ID ka owner hai ya nahi."
        }
      },
      {
        q: {
          en: "Which tool is the industry standard HTTP intercepting proxy for web pentesting?",
          hi: "Web pentesting mein HTTP requests intercept karne ka sabse famous tool kaunsa hai?"
        },
        options: {
          en: ["Wireshark", "Burp Suite", "John the Ripper", "Aircrack-ng"],
          hi: ["Wireshark", "Burp Suite", "John the Ripper", "Aircrack-ng"]
        },
        answer: 1,
        explanation: {
          en: "Burp Suite intercepts, inspects, and modifies HTTP/HTTPS traffic.",
          hi: "Burp Suite browser aur server ke beech HTTP/HTTPS requests ko intercept aur modify karta hai."
        }
      },
      {
        q: {
          en: "Which XSS type is saved permanently inside the server database?",
          hi: "Kaunsa XSS server ke database mein permanently save ho jata hai?"
        },
        options: {
          en: ["Reflected XSS", "Stored XSS", "DOM XSS", "Self XSS"],
          hi: ["Reflected XSS", "Stored XSS", "DOM XSS", "Self XSS"]
        },
        answer: 1,
        explanation: {
          en: "Stored XSS persists in the database and executes whenever victims load the page.",
          hi: "Stored XSS database mein save rehta hai aur har visitor ke page kholne par run hota hai."
        }
      }
    ]
  },
  {
    id: 6,
    free: false,
    defaultPrice: 399,
    badge: "Pro Module",
    duration: "1.5 Hours",
    title: {
      en: "Level 6: Network Scanning & Vulnerability Assessment",
      hi: "Level 6: Network Scanning aur Vulnerability Assessment"
    },
    subtitle: {
      en: "Nmap Deep Scans, NSE Scripts, Banner Grabbing & CVEs",
      hi: "Nmap Deep Scans, NSE Scripts, Banner Grabbing aur CVEs"
    },
    chapters: [
      {
        id: "6.1",
        title: {
          en: "Mastering Nmap Scan Techniques",
          hi: "Nmap Scan Techniques mein Mastery"
        },
        paragraphs: {
          en: [
            "Nmap (Network Mapper) is the essential reconnaissance and auditing scanner in cybersecurity. It discovers live hosts, open ports, exact service versions, and operating systems.",
            "Key flags: -sS (TCP SYN stealth scan), -sV (service version detection), -O (OS fingerprinting), -p- (scan all 65,535 ports), and -T4 (faster timing)."
          ],
          hi: [
            "Nmap cybersecurity ka sabse zaroori network scanner hai jo live servers, open ports, software versions aur operating system ka pata lagata hai.",
            "Main flags: -sS (SYN stealth scan), -sV (version detection), -O (OS detect), -p- (sabhi 65,535 ports scan), aur -T4 (fast speed)."
          ]
        },
        keyPoints: {
          en: [
            "-sS completes half of the TCP handshake, making it fast and stealthier.",
            "-sV grabs exact software versions (e.g., Apache 2.4.49) to match against CVEs.",
            "Always save scan results using -oN or -oA for reporting."
          ],
          hi: [
            "-sS aadha handshake karta hai isliye fast aur stealthy hota hai.",
            "-sV software ka exact version batata hai jisse purane bugs (CVEs) milte hain.",
            "-oN flag se scan output file mein save kar sakte hain."
          ]
        },
        labCommand: "nmap -sS -sV -p 22,80,443 scanme.nmap.org",
        labOutput: [
          "PORT    STATE SERVICE    VERSION",
          "22/tcp  open  ssh        OpenSSH 6.6.1p1 Ubuntu",
          "80/tcp  open  http       Apache httpd 2.4.7",
          "443/tcp closed https"
        ]
      },
      {
        id: "6.2",
        title: {
          en: "Nmap Scripting Engine (NSE) & Vulnerability Checks",
          hi: "Nmap Scripting Engine (NSE) se Bugs Dhoondhna"
        },
        paragraphs: {
          en: [
            "Nmap includes over 600 built-in Lua scripts under NSE that automate brute-forcing, SMB enumeration, SSL cipher checks, and known vulnerability detection.",
            "Running --script vuln tests open services against common security weaknesses automatically."
          ],
          hi: [
            "Nmap ke andar 600 se zyada built-in scripts (NSE) hoti hain jo SSL weaknesses, SMB shares aur known vulnerabilities ko automatically check karti hain.",
            "--script vuln chalane se open ports par famous security bugs ki jaanch ho jati hai."
          ]
        },
        keyPoints: {
          en: [
            "NSE scripts live in /usr/share/nmap/scripts/ on Kali Linux.",
            "--script=http-title quickly grabs page titles across IP ranges.",
            "Combine version detection (-sV) with vuln scripts for accurate results."
          ],
          hi: [
            "Kali Linux mein NSE scripts /usr/share/nmap/scripts/ folder mein hoti hain.",
            "--script=http-title se har IP par chal rahi website ka title mil jata hai.",
            "Accurate result ke liye -sV ke saath NSE scripts chalayein."
          ]
        },
        labCommand: "nmap -p 80 --script http-headers scanme.nmap.org",
        labOutput: [
          "| http-headers:",
          "|   Server: Apache/2.4.7 (Ubuntu)",
          "|   Accept-Ranges: bytes",
          "|_  Connection: close"
        ]
      },
      {
        id: "6.3",
        title: {
          en: "Understanding CVEs, CVSS Scores & Patch Management",
          hi: "CVEs, CVSS Scores aur Patch Management Samajhna"
        },
        paragraphs: {
          en: [
            "Every publicly disclosed vulnerability gets a unique CVE ID (e.g., CVE-2021-44228) and a CVSS severity score from 0.0 to 10.0 (9.0-10.0 is Critical).",
            "Vulnerability scanners map discovered software versions to CVE databases so organizations can prioritize patching critical flaws first."
          ],
          hi: [
            "Har public security bug ko ek unique CVE ID (jaise CVE-2021-44228) aur 0 se 10 tak CVSS severity score milta hai (9.0+ Critical maana jata hai).",
            "Scanners software versions ko CVE list se match karke batate hain ki kaunsa patch sabse pehle lagana hai."
          ]
        },
        keyPoints: {
          en: [
            "CVSS 9.0-10.0 indicates Critical severity requiring immediate patching.",
            "searchsploit searches local Exploit-DB archives offline in Kali Linux.",
            "Patching outdated services eliminates the majority of automated attacks."
          ],
          hi: [
            "9.0 se 10.0 CVSS score wale bugs Critical hote hain aur turant patch maangte hain.",
            "searchsploit command Kali Linux mein offline exploits search karta hai.",
            "Software ko time par update rakhne se 80% automated attacks ruk jate hain."
          ]
        },
        labCommand: "searchsploit openssh 7.2",
        labOutput: [
          "OpenSSH 7.2p2 - Username Enumeration | linux/remote/40136.py"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which Nmap flag detects service and software versions?",
          hi: "Kaunsa Nmap flag service aur software version detect karta hai?"
        },
        options: {
          en: ["-sP", "-sV", "-sn", "-F"],
          hi: ["-sP", "-sV", "-sn", "-F"]
        },
        answer: 1,
        explanation: {
          en: "-sV probes open ports to determine exact service/version info.",
          hi: "-sV open ports se software ka exact version nikalta hai."
        }
      },
      {
        q: {
          en: "Which Nmap flag scans all 65,535 TCP ports?",
          hi: "Sabhi 65,535 ports scan karne ke liye kaunsa flag lagate hain?"
        },
        options: {
          en: ["-p 80", "-p-", "-O", "-sU"],
          hi: ["-p 80", "-p-", "-O", "-sU"]
        },
        answer: 1,
        explanation: {
          en: "-p- is shorthand for -p 1-65535.",
          hi: "-p- ka matlab hai port 1 se 65,535 tak sabhi ports scan karna."
        }
      },
      {
        q: {
          en: "What CVSS score range represents a CRITICAL vulnerability?",
          hi: "Kaunsa CVSS score range CRITICAL vulnerability dikhata hai?"
        },
        options: {
          en: ["0.1 - 3.9", "4.0 - 6.9", "7.0 - 8.9", "9.0 - 10.0"],
          hi: ["0.1 - 3.9", "4.0 - 6.9", "7.0 - 8.9", "9.0 - 10.0"]
        },
        answer: 3,
        explanation: {
          en: "CVSS v3 scores between 9.0 and 10.0 are rated Critical.",
          hi: "9.0 se 10.0 ke beech ka CVSS score Critical severity hota hai."
        }
      },
      {
        q: {
          en: "Which command searches Exploit-DB locally in Kali Linux?",
          hi: "Kali Linux mein offline Exploit-DB search karne ka command kaunsa hai?"
        },
        options: {
          en: ["searchsploit", "netstat", "chmod", "traceroute"],
          hi: ["searchsploit", "netstat", "chmod", "traceroute"]
        },
        answer: 0,
        explanation: {
          en: "searchsploit queries a local copy of Exploit-DB from the terminal.",
          hi: "searchsploit terminal se hi Exploit-DB ke records search kar leta hai."
        }
      },
      {
        q: {
          en: "What does -sS stand for in Nmap?",
          hi: "Nmap mein -sS ka kya matlab hai?"
        },
        options: {
          en: ["TCP SYN Scan", "UDP Scan", "Ping Sweep", "Save Scan"],
          hi: ["TCP SYN Scan", "UDP Scan", "Ping Sweep", "Save Scan"]
        },
        answer: 0,
        explanation: {
          en: "-sS performs a fast half-open TCP SYN scan.",
          hi: "-sS ek fast aur stealthy TCP SYN scan karta hai."
        }
      }
    ]
  },
  {
    id: 7,
    free: false,
    defaultPrice: 499,
    badge: "Advanced",
    duration: "2 Hours",
    title: {
      en: "Level 7: System Hacking & Privilege Escalation",
      hi: "Level 7: System Hacking aur Privilege Escalation"
    },
    subtitle: {
      en: "Password Hashing, SUID Binaries, Sudo & Kernel Hardening",
      hi: "Password Cracking, SUID Binaries, Sudo Misconfigs aur Hardening"
    },
    chapters: [
      {
        id: "7.1",
        title: {
          en: "Password Hashing, Salting & Offline Auditing",
          hi: "Password Hashing, Salting aur Password Auditing"
        },
        paragraphs: {
          en: [
            "Secure systems never store plaintext passwords—they store one-way cryptographic hashes (like bcrypt or Argon2) combined with a random Salt.",
            "Security auditors test password strength using tools like Hashcat and John the Ripper against wordlists (like rockyou.txt) to prove why weak passwords must be blocked."
          ],
          hi: [
            "Secure websites kabhi bhi plain password save nahi karti—woh password ko hash (bcrypt ya Argon2) aur random Salt ke saath store karti hain.",
            "Security auditors John the Ripper aur Hashcat se kamzor passwords ko audit karte hain taaki strong password policy lagayi ja sake."
          ]
        },
        keyPoints: {
          en: [
            "MD5 and SHA-1 are broken for passwords; always use bcrypt or Argon2id.",
            "Salting stops precomputed Rainbow Table attacks.",
            "Enforcing MFA (2FA) blocks 99% of credential stuffing attacks."
          ],
          hi: [
            "Passwords ke liye MD5/SHA-1 purane ho chuke hain; bcrypt ya Argon2 use karein.",
            "Salt jodne se Rainbow Table attacks kaam nahi karte.",
            "Multi-Factor Authentication (2FA) lagane se 99% password attacks ruk jate hain."
          ]
        },
        labCommand: "john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt",
        labOutput: [
          "Loaded 1 password hash (Raw-MD5 [MD5 256/256 AVX2 8x3])",
          "Session completed - 1 password hash cracked"
        ]
      },
      {
        id: "7.2",
        title: {
          en: "Linux Privilege Escalation (Sudo & SUID)",
          hi: "Linux Privilege Escalation (Sudo aur SUID)"
        },
        paragraphs: {
          en: [
            "After gaining a low-privilege shell on a test machine, pentesters look for Privilege Escalation paths to reach root. Common misconfigurations include overly permissive sudo rules (sudo -l) and SUID binaries.",
            "GTFOBins documents how legitimate Unix binaries can be audited and hardened against privilege escalation."
          ],
          hi: [
            "Low-level user access milne ke baad root (admin) access tak pahunchne ko Privilege Escalation kehte hain. Iske main reasons hain galat sudo permissions (sudo -l) aur root-owned SUID files.",
            "GTFOBins website par bataya gaya hai ki misconfigured Linux binaries ko kaise audit aur fix kiya jata hai."
          ]
        },
        keyPoints: {
          en: [
            "Always run sudo -l first to see what commands your user can run as root.",
            "find / -perm -4000 2>/dev/null lists all SUID binaries on Linux.",
            "LinPEAS automates local privilege escalation auditing."
          ],
          hi: [
            "Sabse pehle sudo -l chalakar dekhein ki kaunse commands root rights se chal sakte hain.",
            "find / -perm -4000 2>/dev/null se sabhi SUID files ki list milti hai.",
            "LinPEAS script system ki kamzoriyan automatically scan karti hai."
          ]
        },
        labCommand: "sudo -l",
        labOutput: [
          "User shanhacks may run the following commands on kali:",
          "    (ALL : ALL) ALL"
        ]
      },
      {
        id: "7.3",
        title: {
          en: "Windows Active Directory & Hardening Basics",
          hi: "Windows Active Directory aur System Hardening"
        },
        paragraphs: {
          en: [
            "Enterprise networks rely on Windows Active Directory (AD) to manage thousands of employees and computers. Misconfigured Kerberos settings and weak service account passwords are top AD audit findings.",
            "Hardening includes disabling legacy SMBv1, enforcing Tier-0 admin separation, and monitoring Windows Event IDs (4624/4625)."
          ],
          hi: [
            "Badi companies mein hazaron computers ko manage karne ke liye Windows Active Directory (AD) use hota hai. Kamzor service passwords aur SMB misconfigurations AD ke main risks hain.",
            "System hardening ke liye SMBv1 band karna aur Windows Login Event Logs (4624/4625) monitor karna zaroori hai."
          ]
        },
        keyPoints: {
          en: [
            "Event ID 4625 logs failed Windows logon attempts (detects brute-force).",
            "Disable legacy SMBv1 to prevent wormable exploits like EternalBlue.",
            "Apply Principle of Least Privilege (PoLP) to all user accounts."
          ],
          hi: [
            "Event ID 4625 fail hue Windows login attempts ka record rakhta hai.",
            "EternalBlue jaise attacks se bachne ke liye purana SMBv1 band rakhein.",
            "Har user ko sirf utni hi permission dein jitni kaam ke liye zaroori ho."
          ]
        },
        labCommand: "echo 'Security Baseline: SMBv1=Disabled, NTLMv2=Enforced'",
        labOutput: [
          "Security Baseline: SMBv1=Disabled, NTLMv2=Enforced"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which command checks what sudo commands the current Linux user can run?",
          hi: "Current user kaunse sudo commands chala sakta hai, yeh kis command se dekhte hain?"
        },
        options: {
          en: ["sudo -l", "ls -la", "chmod 777", "passwd -d"],
          hi: ["sudo -l", "ls -la", "chmod 777", "passwd -d"]
        },
        answer: 0,
        explanation: {
          en: "sudo -l lists allowed commands for the invoking user.",
          hi: "sudo -l current user ke liye allowed sudo commands ki list dikhata hai."
        }
      },
      {
        q: {
          en: "Why is a random Salt added to passwords before hashing?",
          hi: "Hashing se pehle password mein random Salt kyun joda jata hai?"
        },
        options: {
          en: ["To make passwords shorter", "To defeat precomputed Rainbow Table attacks", "To disable encryption", "To speed up Wi-Fi"],
          hi: ["Password chhota karne ke liye", "Rainbow Table attacks ko fail karne ke liye", "Encryption band karne ke liye", "Wi-Fi fast karne ke liye"]
        },
        answer: 1,
        explanation: {
          en: "Salting ensures identical passwords produce completely different hashes.",
          hi: "Salt lagane se do same passwords ke hashes bhi bilkul alag bante hain."
        }
      },
      {
        q: {
          en: "Which permission bit allows a binary to run with owner privileges?",
          hi: "Kaunsa permission bit kisi binary ko file owner ke rights se chalne deta hai?"
        },
        options: {
          en: ["SUID (4000)", "Read-Only", "Hidden", "Archive"],
          hi: ["SUID (4000)", "Read-Only", "Hidden", "Archive"]
        },
        answer: 0,
        explanation: {
          en: "SUID (Set User ID) executes the binary using the file owner permissions.",
          hi: "SUID bit lagne par file run karne wale ko file owner ke rights mil jate hain."
        }
      },
      {
        q: {
          en: "Which hashing algorithm is recommended for storing modern web passwords?",
          hi: "Modern websites par passwords store karne ke liye kaunsa algorithm best hai?"
        },
        options: {
          en: ["MD5", "SHA-1", "Argon2id / bcrypt", "Base64"],
          hi: ["MD5", "SHA-1", "Argon2id / bcrypt", "Base64"]
        },
        answer: 2,
        explanation: {
          en: "Argon2id and bcrypt are slow, salted, memory-hard hashing functions built for passwords.",
          hi: "Argon2id aur bcrypt passwords ke liye sabse secure aur slow hashing algorithms hain."
        }
      },
      {
        q: {
          en: "Which Windows Event ID records failed login attempts?",
          hi: "Windows mein fail hue login attempts kis Event ID mein record hote hain?"
        },
        options: {
          en: ["Event ID 4625", "Event ID 100", "Event ID 80", "Event ID 404"],
          hi: ["Event ID 4625", "Event ID 100", "Event ID 80", "Event ID 404"]
        },
        answer: 0,
        explanation: {
          en: "Event ID 4625 indicates an account failed to log on.",
          hi: "Event ID 4625 failed login attempts ko track karta hai."
        }
      }
    ]
  },
  {
    id: 8,
    free: false,
    defaultPrice: 599,
    badge: "Advanced",
    duration: "1.5 Hours",
    title: {
      en: "Level 8: Wireless & Mobile Security Testing",
      hi: "Level 8: Wireless (Wi-Fi) aur Mobile Security Testing"
    },
    subtitle: {
      en: "WPA2/WPA3 Handshakes, Evil Twin & Android APK Analysis",
      hi: "WPA2/WPA3 Security, Evil Twin aur Android APK Analysis"
    },
    chapters: [
      {
        id: "8.1",
        title: {
          en: "Wi-Fi Security Protocols (WEP, WPA2 & WPA3)",
          hi: "Wi-Fi Security Protocols (WEP, WPA2 aur WPA3)"
        },
        paragraphs: {
          en: [
            "Wireless networks broadcast radio packets through the air, making encryption vital. Legacy WEP can be cracked in minutes, while WPA2 uses a 4-way handshake.",
            "Modern WPA3 introduces SAE (Simultaneous Authentication of Equals), which blocks offline dictionary attacks and provides Forward Secrecy."
          ],
          hi: [
            "Wi-Fi signals hawa mein travel karte hain isliye strong encryption zaroori hai. Purana WEP kuch minutes mein toot jata hai, jabki WPA2 4-way handshake use karta hai.",
            "Naya WPA3 protocol SAE encryption lata hai jisse offline dictionary attacks impossible ho jate hain."
          ]
        },
        keyPoints: {
          en: [
            "Disable WPS (Wi-Fi Protected Setup) on routers to block PIN brute-force.",
            "WPA3-Personal with a 14+ character passphrase is the gold standard.",
            "Monitor mode (airmon-ng) allows wireless adapters to capture raw 802.11 frames."
          ],
          hi: [
            "Router mein WPS feature hamesha band rakhein taaki PIN attack na ho.",
            "WPA3 ke saath 14+ characters ka password sabse safe hai.",
            "Monitor mode (airmon-ng) se wireless adapter aas-paas ke Wi-Fi packets dekh sakta hai."
          ]
        },
        labCommand: "iwconfig",
        labOutput: [
          "wlan0     IEEE 802.11  ESSID:'ShanHacks_Lab_5G'",
          "          Mode:Managed  Frequency:5.18 GHz  Bit Rate=866.7 Mb/s"
        ]
      },
      {
        id: "8.2",
        title: {
          en: "Rogue Access Points & Evil Twin Awareness",
          hi: "Rogue Access Points aur Evil Twin Attack se Bachav"
        },
        paragraphs: {
          en: [
            "An Evil Twin attack sets up a fake Wi-Fi hotspot with the exact same SSID (network name) as a legitimate cafe or office router to trick devices into connecting.",
            "Organizations defend against rogue APs using WPA2/WPA3-Enterprise (802.1X) and VPNs on public networks."
          ],
          hi: [
            "Evil Twin attack mein attacker kisi cafe ya office ke Wi-Fi jaisa same naam (SSID) wala nakli hotspot banata hai taaki users usse connect ho jayein.",
            "Isse bachne ke liye public Wi-Fi par hamesha VPN use karein aur companies 802.1X Enterprise authentication lagati hain."
          ]
        },
        keyPoints: {
          en: [
            "Always verify HTTPS padlock and use a trusted VPN on public Wi-Fi.",
            "Turn off Auto-Connect to Open Networks on phones and laptops.",
            "802.1X certificate authentication prevents Evil Twin credential theft."
          ],
          hi: [
            "Public Wi-Fi use karte waqt hamesha VPN on rakhein.",
            "Phone mein Auto-Connect to Open Wi-Fi setting band rakhein.",
            "802.1X Enterprise security nakli Wi-Fi hotspot ko block karti hai."
          ]
        },
        labCommand: "nmcli dev wifi list",
        labOutput: [
          "IN-USE  BSSID              SSID              CHAN  SIGNAL  SECURITY",
          "*       AA:BB:CC:11:22:33  ShanHacks_Lab_5G  36    92      WPA2 WPA3"
        ]
      },
      {
        id: "8.3",
        title: {
          en: "Android APK Static Security Auditing",
          hi: "Android APK Static Security Auditing"
        },
        paragraphs: {
          en: [
            "Android apps are packaged as APK files containing AndroidManifest.xml and compiled bytecode. Security researchers inspect APKs using JADX or APKTool to check for hardcoded API keys and insecure HTTP links.",
            "Developers protect apps using R8 obfuscation, Android Keystore, and SSL Certificate Pinning."
          ],
          hi: [
            "Android apps APK file ke roop mein aati hain jismein AndroidManifest.xml aur compiled code hota hai. Security researchers JADX ya APKTool se APK check karte hain ki kahin developer ne code mein secret API keys toh nahi chhod di.",
            "Developers R8 obfuscation aur SSL Pinning lagakar app ko secure karte hain."
          ]
        },
        keyPoints: {
          en: [
            "Never hardcode secret API keys or Firebase admin tokens inside mobile apps.",
            "Check AndroidManifest.xml for debuggable=true in release builds.",
            "MobSF (Mobile Security Framework) automates Android & iOS security scans."
          ],
          hi: [
            "Mobile app ke code mein kabhi bhi secret API keys hardcode na karein.",
            "Release APK mein debuggable=true hamesha false hona chahiye.",
            "MobSF tool Android aur iOS apps ki security flaws automatically scan karta hai."
          ]
        },
        labCommand: "apktool d sample-app.apk -o decompiled_app",
        labOutput: [
          "I: Using Apktool 2.9.3 on sample-app.apk",
          "I: Decoding AndroidManifest.xml with resources...",
          "I: Copying original files..."
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which Wi-Fi security protocol uses SAE to block offline dictionary attacks?",
          hi: "Kaunsa Wi-Fi protocol offline dictionary attacks ko rokne ke liye SAE use karta hai?"
        },
        options: {
          en: ["WEP", "WPA", "WPA3", "WPS"],
          hi: ["WEP", "WPA", "WPA3", "WPS"]
        },
        answer: 2,
        explanation: {
          en: "WPA3 replaces PSK with Simultaneous Authentication of Equals (SAE).",
          hi: "WPA3 mein SAE encryption hota hai jo offline password cracking rokta hai."
        }
      },
      {
        q: {
          en: "What is a fake Wi-Fi hotspot mimicking a legitimate network name called?",
          hi: "Asli Wi-Fi ke naam ki nakal karke banaye gaye fake hotspot ko kya kehte hain?"
        },
        options: {
          en: ["SQL Injection", "Evil Twin", "Port Forwarding", "DNS Cache"],
          hi: ["SQL Injection", "Evil Twin", "Port Forwarding", "DNS Cache"]
        },
        answer: 1,
        explanation: {
          en: "An Evil Twin clones a trusted SSID to intercept wireless users.",
          hi: "Evil Twin attack mein trusted Wi-Fi jaisa same SSID banaya jata hai."
        }
      },
      {
        q: {
          en: "Which router feature should be disabled to prevent 8-digit PIN brute-force?",
          hi: "8-digit PIN brute-force se bachne ke liye router mein kya band rakhna chahiye?"
        },
        options: {
          en: ["DHCP", "WPS", "NAT", "DNS"],
          hi: ["DHCP", "WPS", "NAT", "DNS"]
        },
        answer: 1,
        explanation: {
          en: "WPS (Wi-Fi Protected Setup) PINs can be brute-forced quickly if enabled.",
          hi: "WPS (Wi-Fi Protected Setup) on rehne par PIN attack ka khatra rehta hai."
        }
      },
      {
        q: {
          en: "Which file inside an Android APK defines permissions and components?",
          hi: "Android APK ke andar kaunsi file permissions aur components define karti hai?"
        },
        options: {
          en: ["index.html", "AndroidManifest.xml", "package.json", "style.css"],
          hi: ["index.html", "AndroidManifest.xml", "package.json", "style.css"]
        },
        answer: 1,
        explanation: {
          en: "AndroidManifest.xml declares app permissions, activities, and receivers.",
          hi: "AndroidManifest.xml mein app ki sabhi permissions aur activities likhi hoti hain."
        }
      },
      {
        q: {
          en: "Which open-source framework automates Android & iOS security testing?",
          hi: "Android aur iOS apps ki automated security testing ka famous framework kaunsa hai?"
        },
        options: {
          en: ["MobSF", "Nmap", "Wireshark", "Metasploit"],
          hi: ["MobSF", "Nmap", "Wireshark", "Metasploit"]
        },
        answer: 0,
        explanation: {
          en: "Mobile Security Framework (MobSF) performs automated static and dynamic app analysis.",
          hi: "MobSF mobile apps ka static aur dynamic security audit karta hai."
        }
      }
    ]
  },
  {
    id: 9,
    free: false,
    defaultPrice: 699,
    badge: "Expert",
    duration: "2 Hours",
    title: {
      en: "Level 9: Cryptography, Malware Analysis & SOC Defense",
      hi: "Level 9: Cryptography, Malware Analysis aur SOC Defense"
    },
    subtitle: {
      en: "Symmetric vs Asymmetric Encryption, Malware Triage & SIEM",
      hi: "Encryption, Safe Malware Triage aur SIEM Log Monitoring"
    },
    chapters: [
      {
        id: "9.1",
        title: {
          en: "Symmetric vs Asymmetric Cryptography & TLS",
          hi: "Symmetric vs Asymmetric Cryptography aur HTTPS/TLS"
        },
        paragraphs: {
          en: [
            "Symmetric encryption (AES-256) uses the exact same secret key to lock and unlock data—making it ultra-fast for encrypting hard drives and files.",
            "Asymmetric encryption (RSA, ECC) uses a Public Key (shared openly) and a Private Key (kept secret). HTTPS combines both for speed and security."
          ],
          hi: [
            "Symmetric encryption (AES-256) mein data lock aur unlock karne ke liye ek hi secret key use hoti hai, jo bahut fast hoti hai.",
            "Asymmetric encryption (RSA/ECC) mein 2 keys hoti hain: Public Key (sabko dikhti hai) aur Private Key (sirf owner ke paas rehti hai). HTTPS in dono ko milakar website secure karta hai."
          ]
        },
        keyPoints: {
          en: [
            "AES-256 is the global standard for symmetric encryption.",
            "Never share your Private Key (.pem / id_rsa) with anyone.",
            "Encoding (Base64) is NOT encryption—anyone can decode Base64 instantly."
          ],
          hi: [
            "AES-256 symmetric encryption ka duniya bhar mein standard hai.",
            "Apni Private Key (.pem ya id_rsa) kabhi kisi ko share na karein.",
            "Base64 sirf encoding hai, encryption nahi—ise koi bhi decode kar sakta hai."
          ]
        },
        labCommand: "echo 'ShanHacks_Pro' | base64",
        labOutput: [
          "U2hhbkhhY2tzX1Bybwo="
        ]
      },
      {
        id: "9.2",
        title: {
          en: "Safe Static Malware Triage & Indicators of Compromise",
          hi: "Safe Static Malware Triage aur IOCs Pehchanna"
        },
        paragraphs: {
          en: [
            "Malware analysts examine suspicious files inside isolated sandboxes without running them first (Static Analysis).",
            "By checking SHA-256 hashes on VirusTotal and extracting readable ASCII strings, analysts uncover Command & Control domains and IOCs."
          ],
          hi: [
            "Malware analysts kisi suspicious file ko bina run kiye isolated sandbox mein check karte hain (Static Analysis).",
            "File ka SHA-256 hash VirusTotal par check karke aur strings command se uske andar chhupe hacker domains (IOCs) pakde jate hain."
          ]
        },
        keyPoints: {
          en: [
            "Never execute unknown binaries on your primary host machine.",
            "IOCs (Indicators of Compromise) include malicious hashes, IPs, and domains.",
            "The strings command extracts readable URLs and text from compiled binaries."
          ],
          hi: [
            "Kisi bhi anjaan file ko apne main computer par kabhi run na karein.",
            "IOCs ka matlab hai malware ke nishan—jaise file hash, IP address ya domain.",
            "strings command kisi binary file ke andar chhupe text aur URLs dikha deta hai."
          ]
        },
        labCommand: "file /bin/ls && strings /bin/ls | head -n 3",
        labOutput: [
          "/bin/ls: ELF 64-bit LSB pie executable, x86-64",
          "/lib64/ld-linux-x86-64.so.2",
          "libselinux.so.1"
        ]
      },
      {
        id: "9.3",
        title: {
          en: "Blue Team Defense, SIEM & Incident Response",
          hi: "Blue Team Defense, SIEM aur Incident Response"
        },
        paragraphs: {
          en: [
            "While Red Teams simulate attacks, Blue Teams defend organizations 24/7 inside a Security Operations Center (SOC) using SIEM tools like Splunk and Wazuh.",
            "Incident Response follows 6 steps: Preparation, Identification, Containment, Eradication, Recovery, and Lessons Learned."
          ],
          hi: [
            "Jahan Red Team attack test karti hai, wahin Blue Team SOC (Security Operations Center) mein baithkar 24/7 company ko bachati hai. SIEM tools (Splunk, Wazuh) saare server logs monitor karte hain.",
            "Attack hone par Incident Response ke 6 steps hote hain: Preparation, Identification, Containment, Eradication, Recovery, aur Lessons Learned."
          ]
        },
        keyPoints: {
          en: [
            "Containment isolates infected machines immediately to stop lateral spread.",
            "Wazuh is a popular free open-source SIEM & XDR platform to practice on.",
            "Blue Team SOC Analyst is one of the highest-hiring entry roles in India."
          ],
          hi: [
            "Containment step mein infected computer ko network se alag kiya jata hai.",
            "Wazuh ek free open-source SIEM tool hai jis par aap practice kar sakte hain.",
            "India mein SOC Analyst (Blue Team) ke liye sabse zyada jobs nikalti hain."
          ]
        },
        labCommand: "echo 'SOC Alert: 10+ failed SSH logins -> Block IP'",
        labOutput: [
          "SOC Alert: 10+ failed SSH logins -> Block IP"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "Which type of encryption uses a Public Key and a Private Key pair?",
          hi: "Kis encryption mein Public Key aur Private Key ki jodi use hoti hai?"
        },
        options: {
          en: ["Symmetric Encryption", "Asymmetric Encryption", "Base64 Encoding", "MD5 Hashing"],
          hi: ["Symmetric Encryption", "Asymmetric Encryption", "Base64 Encoding", "MD5 Hashing"]
        },
        answer: 1,
        explanation: {
          en: "Asymmetric cryptography (RSA/ECC) uses mathematically linked public and private keys.",
          hi: "Asymmetric cryptography mein Public aur Private 2 alag keys hoti hain."
        }
      },
      {
        q: {
          en: "Is Base64 considered secure encryption?",
          hi: "Kya Base64 ko secure encryption maana jata hai?"
        },
        options: {
          en: ["Yes, unbreakable", "No, it is reversible encoding", "Only on Linux", "Yes, with 256-bit keys"],
          hi: ["Haan, unbreakable hai", "Nahi, yeh sirf reversible encoding hai", "Sirf Linux par", "Haan, 256-bit key ke saath"]
        },
        answer: 1,
        explanation: {
          en: "Base64 uses no secret key and can be decoded by anyone immediately.",
          hi: "Base64 mein koi secret key nahi hoti aur ise koi bhi turant decode kar sakta hai."
        }
      },
      {
        q: {
          en: "What does IOC stand for in Incident Response?",
          hi: "Cybersecurity mein IOC ka full form kya hai?"
        },
        options: {
          en: ["Internet of Computers", "Indicator of Compromise", "Internal Output Code", "Input On Console"],
          hi: ["Internet of Computers", "Indicator of Compromise", "Internal Output Code", "Input On Console"]
        },
        answer: 1,
        explanation: {
          en: "Indicators of Compromise (hashes, IPs, domains) provide forensic evidence of an intrusion.",
          hi: "Indicator of Compromise attack ke forensic suboot (hashes, IPs, domains) hote hain."
        }
      },
      {
        q: {
          en: "Which Incident Response step isolates infected hosts to prevent spread?",
          hi: "Malware ko failne se rokne ke liye infected system ko alag karna kaunsa step hai?"
        },
        options: {
          en: ["Containment", "Reconnaissance", "Enumeration", "Footprinting"],
          hi: ["Containment", "Reconnaissance", "Enumeration", "Footprinting"]
        },
        answer: 0,
        explanation: {
          en: "Containment isolates affected systems while preserving forensic evidence.",
          hi: "Containment step mein infected machine ko network se isolate kiya jata hai."
        }
      },
      {
        q: {
          en: "What is the primary function of a SIEM platform like Splunk or Wazuh?",
          hi: "Splunk ya Wazuh jaise SIEM platform ka main kaam kya hai?"
        },
        options: {
          en: ["Designing logos", "Centralized log collection & security alerting", "Video editing", "Wi-Fi boosting"],
          hi: ["Logo banana", "Logs ikattha karke real-time security alerts dena", "Video editing", "Wi-Fi speed badhana"]
        },
        answer: 1,
        explanation: {
          en: "SIEM aggregates logs across infrastructure to detect threats in real time.",
          hi: "SIEM poore network ke logs ko analyze karke suspicious activity par alert deta hai."
        }
      }
    ]
  },
  {
    id: 10,
    free: false,
    defaultPrice: 999,
    badge: "Career Track",
    duration: "2.5 Hours",
    title: {
      en: "Level 10: Bug Bounty Hunting & Cybersecurity Career",
      hi: "Level 10: Bug Bounty Hunting aur Cybersecurity Career Roadmap"
    },
    subtitle: {
      en: "HackerOne/Bugcrowd, PoC Reports, Certifications & Jobs",
      hi: "HackerOne/Bugcrowd, Bug Report Writing, Certifications aur Jobs"
    },
    chapters: [
      {
        id: "10.1",
        title: {
          en: "Bug Bounty Platforms, Scope Rules & Duplicate Avoidance",
          hi: "Bug Bounty Platforms, Scope Rules aur Duplicates se Bachna"
        },
        paragraphs: {
          en: [
            "Platforms like HackerOne, Bugcrowd, Intigriti, and NCIIPC (India) legally reward researchers for valid security bugs.",
            "Always read the Program Scope carefully. Focus on business-logic flaws and access control (IDOR) rather than noisy automated scanners."
          ],
          hi: [
            "HackerOne, Bugcrowd, aur India ke NCIIPC program par legal tarike se bugs report karke researchers bounties kama sakte hain.",
            "Hamesha Program Scope dhyaan se padhein. Automated tools ki jagah Business Logic aur IDOR bugs par focus karein."
          ]
        },
        keyPoints: {
          en: [
            "Never test Out-of-Scope targets or run noisy DDoS/spam tools.",
            "Business logic bugs (coupon abuse, price tampering, IDOR) rarely have duplicates.",
            "Start with VDP (Vulnerability Disclosure Programs) to build reputation points first."
          ],
          hi: [
            "Out-of-Scope domains par kabhi testing na karein.",
            "Business logic bugs (coupon abuse, IDOR) mein duplicate milne ka dar kam rehta hai.",
            "Shuruat mein VDP programs par valid bugs submit karke profile points badhayein."
          ]
        },
        labCommand: "echo 'Checklist: 1. Read Scope -> 2. Map Endpoints -> 3. Test IDOR'",
        labOutput: [
          "Checklist: 1. Read Scope -> 2. Map Endpoints -> 3. Test IDOR"
        ]
      },
      {
        id: "10.2",
        title: {
          en: "Writing High-Impact Vulnerability PoC Reports",
          hi: "High-Impact Vulnerability Report (PoC) Kaise Likhein"
        },
        paragraphs: {
          en: [
            "A clear, reproducible report determines whether a bug gets triaged quickly and earns a strong bounty.",
            "Include 6 parts: Clear Title, Affected Endpoint, Step-by-Step Reproduction Steps, Proof of Concept (Video/Screenshot), Business Impact, and Remediation Fix."
          ],
          hi: [
            "Ek clear report likhne se aapka bug jaldi accept hota hai aur achha bounty payout milta hai.",
            "Har achhi report mein 6 cheezein honi chahiye: Clear Title, Affected URL, Step-by-Step Reproduce Steps, Proof of Concept, Business Impact, aur Remediation Fix."
          ]
        },
        keyPoints: {
          en: [
            "Keep PoC videos under 60 seconds and mask sensitive user data.",
            "Explain real business impact clearly to the security team.",
            "Be polite and responsive when triagers ask clarifying questions."
          ],
          hi: [
            "PoC video 60 seconds se chhota rakhein aur doosre users ka data blur karein.",
            "Report mein real business impact zaroor samjhayein.",
            "Security team ke sawalon ka polite aur fast jawab dein."
          ]
        },
        labCommand: "echo 'Title: IDOR on /api/v2/receipts | Severity: High (CVSS 8.2)'",
        labOutput: [
          "Title: IDOR on /api/v2/receipts | Severity: High (CVSS 8.2)"
        ]
      },
      {
        id: "10.3",
        title: {
          en: "Cybersecurity Job Roles, Certifications & Resume Roadmap",
          hi: "Cybersecurity Jobs, Certifications aur Career Roadmap"
        },
        paragraphs: {
          en: [
            "Top career paths after completing ShanHacks: SOC Analyst (L1/L2), Junior Penetration Tester, Application Security Engineer, and Bug Bounty Researcher.",
            "Recognized certifications to aim for: CompTIA Security+, eJPT, CEH, and OSCP. Build a GitHub portfolio with write-ups and PortSwigger Academy labs."
          ],
          hi: [
            "ShanHacks complete karne ke baad aap SOC Analyst, Junior Penetration Tester, Application Security Engineer, ya Bug Bounty Researcher ban sakte hain.",
            "Top certifications: CompTIA Security+, eJPT, CEH, aur OSCP. Apne resume mein GitHub scripts aur PortSwigger Academy labs zaroor jodein."
          ]
        },
        keyPoints: {
          en: [
            "Hands-on labs (TryHackMe, HackTheBox, PortSwigger Academy) beat pure theory.",
            "PortSwigger Web Security Academy is 100% free and the best web hacking lab.",
            "Document your learnings on LinkedIn and GitHub to attract recruiters."
          ],
          hi: [
            "Sirf theory ki jagah PortSwigger Academy aur TryHackMe labs solve karein.",
            "PortSwigger Web Security Academy bilkul free hai aur web hacking ke liye best hai.",
            "Apne write-ups aur projects GitHub aur LinkedIn par share karein."
          ]
        },
        labCommand: "echo 'Congratulations! All 10 Levels of ShanHacks Completed!'",
        labOutput: [
          "Congratulations! All 10 Levels of ShanHacks Completed!"
        ]
      }
    ],
    quiz: [
      {
        q: {
          en: "What is the #1 rule before testing any target on HackerOne or Bugcrowd?",
          hi: "HackerOne ya Bugcrowd par testing shuru karne se pehle #1 rule kya hai?"
        },
        options: {
          en: ["Run automated scanners immediately", "Read and strictly follow the Program Scope", "Email the CEO", "Use default passwords"],
          hi: ["Turant automated scanner chalana", "Program Scope dhyaan se padhna aur follow karna", "CEO ko email karna", "Default passwords lagana"]
        },
        answer: 1,
        explanation: {
          en: "Testing out-of-scope assets violates program rules and legal safe harbor.",
          hi: "Out-of-scope assets test karne se legal safe harbor khatam ho jata hai aur ban lag sakta hai."
        }
      },
      {
        q: {
          en: "Which free online platform offers the best hands-on web vulnerability labs?",
          hi: "Web vulnerabilities ki free hands-on practice ke liye kaunsa platform best hai?"
        },
        options: {
          en: ["PortSwigger Web Security Academy", "TikTok", "Canva", "Pinterest"],
          hi: ["PortSwigger Web Security Academy", "TikTok", "Canva", "Pinterest"]
        },
        answer: 0,
        explanation: {
          en: "PortSwigger Academy provides free interactive labs for SQLi, XSS, IDOR, and CSRF.",
          hi: "PortSwigger Web Security Academy par SQLi, XSS, IDOR ki free interactive labs hain."
        }
      },
      {
        q: {
          en: "Which vulnerability category typically yields fewer duplicates in bug bounty?",
          hi: "Bug bounty mein kis tarah ke bugs mein duplicates kam milte hain?"
        },
        options: {
          en: ["Missing security headers", "Business Logic & Access Control (IDOR) flaws", "Automated Nmap output", "Outdated jQuery banner"],
          hi: ["Missing security headers", "Business Logic aur Access Control (IDOR) bugs", "Automated Nmap output", "Purana jQuery banner"]
        },
        answer: 1,
        explanation: {
          en: "Manual business-logic flaws require human understanding and are rarely found by bots.",
          hi: "Business logic bugs automated bots nahi pakad paate isliye unmein duplicates kam hote hain."
        }
      },
      {
        q: {
          en: "What does PoC stand for in a vulnerability report?",
          hi: "Vulnerability report mein PoC ka full form kya hota hai?"
        },
        options: {
          en: ["Point of Contact", "Proof of Concept", "Port of Computer", "Protocol of Cloud"],
          hi: ["Point of Contact", "Proof of Concept", "Port of Computer", "Protocol of Cloud"]
        },
        answer: 1,
        explanation: {
          en: "Proof of Concept demonstrates step-by-step how the bug can be reproduced safely.",
          hi: "Proof of Concept step-by-step dikhata hai ki bug ko safely kaise reproduce kiya ja sakta hai."
        }
      },
      {
        q: {
          en: "Which certification is widely recognized as a hands-on entry pentesting cert?",
          hi: "Hands-on entry-level pentesting ke liye kaunsa certification popular hai?"
        },
        options: {
          en: ["eJPT / CompTIA Security+", "Photoshop Certified", "CCIE", "PMP"],
          hi: ["eJPT / CompTIA Security+", "Photoshop Certified", "CCIE", "PMP"]
        },
        answer: 0,
        explanation: {
          en: "eJPT and CompTIA Security+ validate foundational practical cybersecurity skills.",
          hi: "eJPT aur CompTIA Security+ beginners ke liye best cybersecurity certifications hain."
        }
      }
    ]
  }
];

export default function App() {
  const [lang, setLang] = useState("hi");
  const [activeLevelId, setActiveLevelId] = useState(1);
  const [activeTab, setActiveTab] = useState("lessons");
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);

  const [unlockedLevels, setUnlockedLevels] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shanhacks_unlocked") || "[]");
    } catch {
      return [];
    }
  });
  const [completedChapters, setCompletedChapters] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shanhacks_chapters") || "[]");
    } catch {
      return [];
    }
  });
  const [quizScores, setQuizScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shanhacks_scores") || "{}");
    } catch {
      return {};
    }
  });
  const [customPrices, setCustomPrices] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shanhacks_prices") || "{}");
    } catch {
      return {};
    }
  });
  const [announcement, setAnnouncement] = useState(() => {
    return (
      localStorage.getItem("shanhacks_announcement") ||
      "ShanHacks 2026: Levels 1 to 4 (40% Course) FREE! Unlock Pro Levels 5-10 with Instant Code."
    );
  });

  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [unlockModalLevel, setUnlockModalLevel] = useState(null);
  const [studentEmail, setStudentEmail] = useState("");
  const [unlockCodeInput, setUnlockCodeInput] = useState("");
  const [unlockError, setUnlockError] = useState("");
  const [copiedText, setCopiedText] = useState("");

  const [certModalLevel, setCertModalLevel] = useState(null);
  const [certStudentName, setCertStudentName] = useState("");

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [isAdminAuth, setIsAdminAuth] = useState(false);
  const [adminEmailInput, setAdminEmailInput] = useState("");
  const [adminPassInput, setAdminPassInput] = useState("");
  const [adminAuthError, setAdminAuthError] = useState("");
  const [genEmail, setGenEmail] = useState("");
  const [genLevel, setGenLevel] = useState("ALL");
  const [generatedCodeResult, setGeneratedCodeResult] = useState("");

  useEffect(() => {
    localStorage.setItem("shanhacks_unlocked", JSON.stringify(unlockedLevels));
  }, [unlockedLevels]);

  useEffect(() => {
    localStorage.setItem("shanhacks_chapters", JSON.stringify(completedChapters));
  }, [completedChapters]);

  useEffect(() => {
    localStorage.setItem("shanhacks_scores", JSON.stringify(quizScores));
  }, [quizScores]);

  useEffect(() => {
    localStorage.setItem("shanhacks_prices", JSON.stringify(customPrices));
  }, [customPrices]);

  useEffect(() => {
    localStorage.setItem("shanhacks_announcement", announcement);
  }, [announcement]);

  const currentLevel = LEVELS_DATA.find((l) => l.id === activeLevelId) || LEVELS_DATA[0];
  const currentChapter = currentLevel.chapters[activeChapterIdx] || currentLevel.chapters[0];

  const isLevelUnlocked = (lvl) => {
    if (lvl.free) return true;
    return unlockedLevels.includes(lvl.id) || unlockedLevels.includes("ALL");
  };

  const getLevelPrice = (lvl) => {
    if (lvl.free) return 0;
    return customPrices[lvl.id] !== undefined ? Number(customPrices[lvl.id]) : lvl.defaultPrice;
  };

  const handleCopy = (text, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const handleSelectLevel = (lvl) => {
    if (!isLevelUnlocked(lvl)) {
      setUnlockModalLevel(lvl);
      setUnlockError("");
      setUnlockCodeInput("");
      return;
    }
    setActiveLevelId(lvl.id);
    setActiveChapterIdx(0);
    setActiveTab("lessons");
    setSelectedAnswers({});
    setQuizSubmitted(false);
  };

  const handleMarkChapterComplete = (chapId) => {
    if (!completedChapters.includes(chapId)) {
      setCompletedChapters([...completedChapters, chapId]);
    }
    if (activeChapterIdx < currentLevel.chapters.length - 1) {
      setActiveChapterIdx(activeChapterIdx + 1);
    } else {
      setActiveTab("quiz");
    }
  };

  const handleDownloadNotes = (lvl) => {
    const lines = [
      "====================================================",
      "SHANHACKS CYBER ACADEMY - REVISION NOTES",
      lvl.title[lang],
      lvl.subtitle[lang],
      "====================================================",
      ""
    ];
    lvl.chapters.forEach((ch, idx) => {
      lines.push(`CHAPTER ${idx + 1}: ${ch.title[lang]}`);
      lines.push("----------------------------------------------------");
      ch.paragraphs[lang].forEach((p) => lines.push(p));
      lines.push("");
      lines.push("KEY TAKEAWAYS:");
      ch.keyPoints[lang].forEach((kp) => lines.push(` * ${kp}`));
      lines.push("");
      lines.push(`LAB COMMAND: $ ${ch.labCommand}`);
      ch.labOutput.forEach((out) => lines.push(out));
      lines.push("");
    });
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ShanHacks_Level_${lvl.id}_Notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleVerifyUnlockCode = (e) => {
    e.preventDefault();
    if (!unlockModalLevel) return;
    const cleanEmail = studentEmail.trim().toLowerCase();
    const cleanCode = unlockCodeInput.trim().toUpperCase();
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setUnlockError(
        lang === "hi" ? "Kripya apna valid email address daalein." : "Please enter a valid email address."
      );
      return;
    }
    const expectedSingle = generateUnlockCode(cleanEmail, unlockModalLevel.id);
    const expectedAll = generateUnlockCode(cleanEmail, "ALL");

    if (cleanCode === expectedAll) {
      setUnlockedLevels(["ALL", 5, 6, 7, 8, 9, 10]);
      setActiveLevelId(unlockModalLevel.id);
      setActiveChapterIdx(0);
      setActiveTab("lessons");
      setUnlockModalLevel(null);
      setUnlockError("");
    } else if (cleanCode === expectedSingle) {
      if (!unlockedLevels.includes(unlockModalLevel.id)) {
        setUnlockedLevels([...unlockedLevels, unlockModalLevel.id]);
      }
      setActiveLevelId(unlockModalLevel.id);
      setActiveChapterIdx(0);
      setActiveTab("lessons");
      setUnlockModalLevel(null);
      setUnlockError("");
    } else {
      setUnlockError(
        lang === "hi"
          ? "Invalid Unlock Code! Check karein ki email aur code bilkul sahi ho."
          : "Invalid Unlock Code! Ensure both your email and unlock code match."
      );
    }
  };

  const handleSubmitQuiz = () => {
    let correct = 0;
    currentLevel.quiz.forEach((item, idx) => {
      if (selectedAnswers[idx] === item.answer) correct += 1;
    });
    setQuizSubmitted(true);
    const prevBest = quizScores[currentLevel.id] || 0;
    if (correct > prevBest) {
      setQuizScores({ ...quizScores, [currentLevel.id]: correct });
    }
  };

  const totalChaptersCount = LEVELS_DATA.reduce((acc, l) => acc + l.chapters.length, 0);
  const passedLevelsCount = Object.values(quizScores).filter((s) => s >= 3).length;
  const totalXP = completedChapters.length * 25 + passedLevelsCount * 100;

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminEmailInput.trim().toLowerCase() === ADMIN_EMAIL && adminPassInput === ADMIN_PASS) {
      setIsAdminAuth(true);
      setAdminAuthError("");
    } else {
      setAdminAuthError("Invalid admin credentials.");
    }
  };

  const handleGenerateAdminCode = (e) => {
    e.preventDefault();
    if (!genEmail.trim() || !genEmail.includes("@")) return;
    const code = generateUnlockCode(genEmail, genLevel);
    setGeneratedCodeResult(code);
  };

  const whatsappShareText = [
    "ShanHacks Course Unlocked!",
    `Email: ${genEmail}`,
    `Unlock Code: ${generatedCodeResult}`,
    "Site par jakar apna email aur code daalein!"
  ].join("\n");

  return (
    <div className="min-h-screen bg-[#070709] text-gray-100 font-sans selection:bg-red-600 selection:text-white">
      <div className="bg-gradient-to-r from-red-950 via-red-700 to-red-950 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium border-b border-red-500/40">
        {announcement}
      </div>

      <header className="sticky top-0 z-40 bg-[#0b0b0f]/95 backdrop-blur border-b border-red-900/40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-red-900 flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.45)] border border-red-400/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                SHAN<span className="text-red-500">HACKS</span>
              </h1>
              <p className="text-[11px] text-gray-400 uppercase tracking-widest">
                Zero-to-Pro Ethical Hacking Academy
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:flex items-center gap-1.5 bg-zinc-900 border border-red-500/30 px-3 py-1.5 rounded-lg text-xs">
              <span className="text-red-400 font-bold">{totalXP} XP</span>
              <span className="text-gray-500">|</span>
              <span className="text-gray-300">
                {completedChapters.length}/{totalChaptersCount} Lessons
              </span>
            </div>

            <div className="flex bg-zinc-900 p-1 rounded-lg border border-zinc-800">
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                  lang === "en" ? "bg-red-600 text-white shadow" : "text-gray-400 hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded text-xs font-semibold transition ${
                  lang === "hi" ? "bg-red-600 text-white shadow" : "text-gray-400 hover:text-white"
                }`}
              >
                Hinglish
              </button>
            </div>

            <button
              onClick={() => setShowAdminModal(true)}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-red-950/60 border border-red-500/40 text-red-400 hover:text-red-300 text-xs font-bold transition flex items-center gap-1.5"
            >
              Admin
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-4 space-y-3">
          <div className="bg-[#0e0e13] border border-zinc-800/90 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold uppercase tracking-wider text-red-400">
                10-Level Course Roadmap
              </h2>
              <span className="text-xs text-gray-400">40% Free</span>
            </div>

            <div className="space-y-2 max-h-[72vh] overflow-y-auto pr-1">
              {LEVELS_DATA.map((lvl) => {
                const unlocked = isLevelUnlocked(lvl);
                const isSelected = lvl.id === activeLevelId;
                const doneChaps = lvl.chapters.filter((c) => completedChapters.includes(c.id)).length;
                const price = getLevelPrice(lvl);

                return (
                  <button
                    key={lvl.id}
                    onClick={() => handleSelectLevel(lvl)}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      isSelected
                        ? "bg-gradient-to-r from-red-950/80 to-zinc-900 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.25)]"
                        : "bg-zinc-900/60 hover:bg-zinc-900 border-zinc-800/80"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-zinc-800 text-gray-300">
                        {lvl.badge} - {lvl.duration}
                      </span>
                      {lvl.free ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                          FREE
                        </span>
                      ) : unlocked ? (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
                          UNLOCKED
                        </span>
                      ) : (
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-400 border border-amber-500/30">
                          Rs.{price}
                        </span>
                      )}
                    </div>

                    <div className="font-bold text-sm text-white line-clamp-1">{lvl.title[lang]}</div>
                    <div className="text-xs text-gray-400 line-clamp-1 mt-0.5">{lvl.subtitle[lang]}</div>

                    <div className="mt-2 flex items-center justify-between text-[11px] text-gray-400">
                      <span>
                        Lessons: {doneChaps}/{lvl.chapters.length}
                      </span>
                      <span>
                        Quiz: {quizScores[lvl.id] !== undefined ? `${quizScores[lvl.id]}/5` : "Pending"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="lg:col-span-8 space-y-5">
          <div className="bg-gradient-to-br from-[#121218] to-[#0b0b0f] border border-red-900/40 rounded-2xl p-5 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-600/20 text-red-400 border border-red-500/30">
                    {currentLevel.badge}
                  </span>
                  <span className="text-xs text-gray-400">{currentLevel.duration}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">{currentLevel.title[lang]}</h2>
                <p className="text-sm text-gray-400 mt-1">{currentLevel.subtitle[lang]}</p>
              </div>

              <button
                onClick={() => handleDownloadNotes(currentLevel)}
                className="px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-xs font-semibold text-gray-200 transition"
              >
                Download Revision Notes
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2 bg-black/60 p-1.5 rounded-xl border border-zinc-800">
              <button
                onClick={() => setActiveTab("lessons")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition ${
                  activeTab === "lessons"
                    ? "bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Course Lessons ({currentLevel.chapters.length} Chapters)
              </button>

              <button
                onClick={() => setActiveTab("quiz")}
                className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-bold transition ${
                  activeTab === "quiz"
                    ? "bg-red-600 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Level Quiz (5 MCQs)
              </button>
            </div>
          </div>

          {activeTab === "lessons" && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {currentLevel.chapters.map((chap, idx) => {
                  const isDone = completedChapters.includes(chap.id);
                  const isCurrent = idx === activeChapterIdx;
                  return (
                    <button
                      key={chap.id}
                      onClick={() => setActiveChapterIdx(idx)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition flex items-center gap-2 ${
                        isCurrent
                          ? "bg-red-600/20 border-red-500 text-white"
                          : "bg-zinc-900/80 border-zinc-800 text-gray-400 hover:text-white"
                      }`}
                    >
                      <span>{isDone ? "[Done]" : `[${idx + 1}]`}</span>
                      <span>
                        {chap.title[lang].slice(0, 28)}
                        {chap.title[lang].length > 28 ? "..." : ""}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#0e0e13] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                    Module {currentChapter.id}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white mt-1">{currentChapter.title[lang]}</h3>
                </div>

                <div className="space-y-3 text-sm sm:text-base text-gray-300 leading-relaxed">
                  {currentChapter.paragraphs[lang].map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                <div className="bg-red-950/20 border border-red-500/30 rounded-xl p-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-red-400 mb-2">
                    Key Security Takeaways
                  </h4>
                  <ul className="space-y-1.5 text-sm text-gray-200">
                    {currentChapter.keyPoints[lang].map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red-500 font-bold">*</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#050507] border border-zinc-800 rounded-xl overflow-hidden">
                  <div className="bg-zinc-900/90 px-4 py-2 flex items-center justify-between border-b border-zinc-800">
                    <span className="text-xs text-gray-400 font-mono">shanhacks@kali-lab:~</span>
                    <button
                      onClick={() => handleCopy(currentChapter.labCommand, currentChapter.id)}
                      className="text-xs px-2.5 py-1 rounded bg-zinc-800 hover:bg-red-600 text-gray-200 hover:text-white transition font-mono"
                    >
                      {copiedText === currentChapter.id ? "Copied!" : "Copy Command"}
                    </button>
                  </div>
                  <div className="p-4 font-mono text-xs sm:text-sm space-y-2 overflow-x-auto">
                    <div className="text-emerald-400">
                      <span className="text-red-500 font-bold">$ </span>
                      {currentChapter.labCommand}
                    </div>
                    <div className="text-gray-400 text-xs space-y-1">
                      {currentChapter.labOutput.map((line, lIdx) => (
                        <div key={lIdx}>{line}</div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80">
                  <button
                    disabled={activeChapterIdx === 0}
                    onClick={() => setActiveChapterIdx(Math.max(0, activeChapterIdx - 1))}
                    className="px-4 py-2 rounded-xl bg-zinc-900 disabled:opacity-40 text-xs font-bold text-gray-300 hover:bg-zinc-800"
                  >
                    Previous Chapter
                  </button>

                  <button
                    onClick={() => handleMarkChapterComplete(currentChapter.id)}
                    className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold shadow-[0_0_15px_rgba(220,38,38,0.4)] transition"
                  >
                    {activeChapterIdx < currentLevel.chapters.length - 1
                      ? "Complete & Next Chapter"
                      : "Finish Lessons & Take Quiz"}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="bg-[#0e0e13] border border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">
                  Level {currentLevel.id} Knowledge Check (5 Questions)
                </h3>
                {quizSubmitted && (
                  <span className="px-3 py-1 rounded-lg bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-bold">
                    Score: {quizScores[currentLevel.id] || 0} / 5
                  </span>
                )}
              </div>

              <div className="space-y-5">
                {currentLevel.quiz.map((qItem, qIdx) => (
                  <div key={qIdx} className="p-4 rounded-xl bg-zinc-900/70 border border-zinc-800 space-y-3">
                    <div className="font-semibold text-sm sm:text-base text-white">
                      {qIdx + 1}. {qItem.q[lang]}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {qItem.options[lang].map((opt, oIdx) => {
                        const isPicked = selectedAnswers[qIdx] === oIdx;
                        const isCorrect = qItem.answer === oIdx;
                        let btnClass = "bg-zinc-950 border-zinc-800 text-gray-300 hover:border-red-500/50";
                        if (quizSubmitted) {
                          if (isCorrect) {
                            btnClass = "bg-emerald-950/60 border-emerald-500 text-emerald-300 font-semibold";
                          } else if (isPicked && !isCorrect) {
                            btnClass = "bg-red-950/60 border-red-500 text-red-300";
                          }
                        } else if (isPicked) {
                          btnClass = "bg-red-600/20 border-red-500 text-white font-semibold";
                        }

                        return (
                          <button
                            key={oIdx}
                            disabled={quizSubmitted}
                            onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                            className={`p-3 rounded-lg border text-left text-xs sm:text-sm transition ${btnClass}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="text-xs text-gray-300 bg-black/50 p-2.5 rounded-lg border border-zinc-800">
                        Explanation: {qItem.explanation[lang]}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                {!quizSubmitted ? (
                  <button
                    onClick={handleSubmitQuiz}
                    className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold shadow-[0_0_15px_rgba(220,38,38,0.4)]"
                  >
                    Submit Quiz & Check Score
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      onClick={() => {
                        setSelectedAnswers({});
                        setQuizSubmitted(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-white"
                    >
                      Retry Quiz
                    </button>

                    {(quizScores[currentLevel.id] || 0) >= 3 && (
                      <button
                        onClick={() => setCertModalLevel(currentLevel)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow"
                      >
                        Claim Completion Certificate
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </main>

      {unlockModalLevel && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101016] border border-red-500/40 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-red-400 uppercase">Unlock Pro Course</span>
                <h3 className="text-lg font-extrabold text-white mt-0.5">{unlockModalLevel.title[lang]}</h3>
              </div>
              <button
                onClick={() => setUnlockModalLevel(null)}
                className="text-gray-400 hover:text-white text-lg font-bold px-2"
              >
                X
              </button>
            </div>

            <div className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-4 text-center space-y-3">
              <div className="text-sm font-bold text-white">
                Course Fee: <span className="text-red-400 text-lg">Rs.{getLevelPrice(unlockModalLevel)}</span>
              </div>

              <div className="flex justify-center">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
                    `upi://pay?pa=${UPI_ID}&pn=ShanHacks&am=${getLevelPrice(unlockModalLevel)}&cu=INR`
                  )}`}
                  alt="ShanHacks UPI QR"
                  className="w-36 h-36 rounded-lg bg-white p-1.5"
                />
              </div>

              <div className="flex items-center justify-center gap-2 text-xs">
                <span className="text-gray-400">UPI ID:</span>
                <code className="bg-black px-2 py-1 rounded text-red-400 font-bold">{UPI_ID}</code>
                <button
                  onClick={() => handleCopy(UPI_ID, "upi")}
                  className="px-2 py-1 rounded bg-zinc-800 hover:bg-red-600 text-white"
                >
                  {copiedText === "upi" ? "Copied" : "Copy"}
                </button>
              </div>

              <a
                href={`https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(
                  `Hi ShanHacks! Maine ${unlockModalLevel.title.en} (Rs.${getLevelPrice(
                    unlockModalLevel
                  )}) ke liye UPI payment kar diya hai. Mera Email: ${studentEmail || "[Enter Email]"}. Please unlock code bhej dein.`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="block w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition"
              >
                Send Payment Screenshot on WhatsApp
              </a>
            </div>

            <form onSubmit={handleVerifyUnlockCode} className="space-y-3 border-t border-zinc-800 pt-3">
              <div className="text-xs font-bold text-gray-300">
                Already Paid? Enter Your Email & Unlock Code:
              </div>

              <input
                type="email"
                required
                placeholder="Student Email (e.g. name@gmail.com)"
                value={studentEmail}
                onChange={(e) => setStudentEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white focus:border-red-500 outline-none"
              />

              <input
                type="text"
                required
                placeholder="Unlock Code (SHAN-XXXX-XXXX)"
                value={unlockCodeInput}
                onChange={(e) => setUnlockCodeInput(e.target.value.toUpperCase())}
                className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm font-mono text-white focus:border-red-500 outline-none"
              />

              {unlockError && <p className="text-xs text-red-400 font-medium">{unlockError}</p>}

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold"
              >
                Unlock Course Now
              </button>
            </form>
          </div>
        </div>
      )}

      {certModalLevel && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101016] border border-red-500/50 rounded-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">ShanHacks Official Certificate</h3>
              <button onClick={() => setCertModalLevel(null)} className="text-gray-400 hover:text-white font-bold">
                X
              </button>
            </div>

            <input
              type="text"
              placeholder="Enter Your Full Name for Certificate"
              value={certStudentName}
              onChange={(e) => setCertStudentName(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
            />

            <div className="border-2 border-red-500/60 rounded-xl p-6 bg-gradient-to-br from-zinc-950 via-black to-red-950/30 text-center space-y-2">
              <div className="text-xs uppercase tracking-widest text-red-400 font-bold">
                ShanHacks Cyber Academy
              </div>
              <div className="text-xl font-extrabold text-white">CERTIFICATE OF COMPLETION</div>
              <p className="text-xs text-gray-400">This certifies that</p>
              <div className="text-lg font-bold text-red-400 underline">
                {certStudentName.trim() || "Ethical Hacking Student"}
              </div>
              <p className="text-xs text-gray-300">has successfully completed lessons & passed the assessment for</p>
              <div className="text-sm font-bold text-white">{certModalLevel.title.en}</div>
              <div className="text-[11px] text-gray-500 pt-2">
                Issued Date: {new Date().toLocaleDateString()} - Verified by ShanHacks
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold"
            >
              Print / Save Certificate as PDF
            </button>
          </div>
        </div>
      )}

      {showAdminModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#101016] border border-red-500/40 rounded-2xl max-w-lg w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-white">ShanHacks Admin Control</h3>
              <button
                onClick={() => setShowAdminModal(false)}
                className="text-gray-400 hover:text-white font-bold px-2"
              >
                X
              </button>
            </div>

            {!isAdminAuth ? (
              <form onSubmit={handleAdminLogin} className="space-y-3">
                <input
                  type="email"
                  required
                  placeholder="Admin Email"
                  value={adminEmailInput}
                  onChange={(e) => setAdminEmailInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
                />
                <input
                  type="password"
                  required
                  placeholder="Admin Password"
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-sm text-white"
                />
                {adminAuthError && <p className="text-xs text-red-400">{adminAuthError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold"
                >
                  Login to Admin Dashboard
                </button>
              </form>
            ) : (
              <div className="space-y-5">
                <form
                  onSubmit={handleGenerateAdminCode}
                  className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 space-y-3"
                >
                  <div className="text-xs font-bold uppercase text-red-400">
                    1. Generate Student Unlock Code
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="Buyer Email Address"
                    value={genEmail}
                    onChange={(e) => setGenEmail(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                  />
                  <select
                    value={genLevel}
                    onChange={(e) => setGenLevel(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-sm text-white"
                  >
                    <option value="ALL">ALL LEVELS BUNDLE (Levels 5-10)</option>
                    {LEVELS_DATA.filter((l) => !l.free).map((l) => (
                      <option key={l.id} value={l.id}>
                        Level {l.id} Only (Rs.{getLevelPrice(l)})
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="w-full py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-xs font-bold"
                  >
                    Generate Unique Code
                  </button>

                  {generatedCodeResult && (
                    <div className="p-3 rounded-lg bg-black border border-emerald-500/40 space-y-2">
                      <div className="flex items-center justify-between">
                        <code className="text-emerald-400 font-bold text-sm">{generatedCodeResult}</code>
                        <button
                          type="button"
                          onClick={() => handleCopy(generatedCodeResult, "admincode")}
                          className="px-2.5 py-1 rounded bg-zinc-800 text-xs text-white"
                        >
                          {copiedText === "admincode" ? "Copied!" : "Copy"}
                        </button>
                      </div>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(whatsappShareText)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="block text-center py-1.5 rounded bg-emerald-600 text-white text-xs font-bold"
                      >
                        Share Code via WhatsApp
                      </a>
                    </div>
                  )}
                </form>

                <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-bold uppercase text-red-400">2. Manage Paid Course Prices (Rs.)</div>
                  <div className="grid grid-cols-2 gap-2">
                    {LEVELS_DATA.filter((l) => !l.free).map((l) => (
                      <div key={l.id} className="flex items-center justify-between bg-zinc-950 p-2 rounded-lg border border-zinc-800">
                        <span className="text-xs text-gray-300">Level {l.id}</span>
                        <input
                          type="number"
                          value={getLevelPrice(l)}
                          onChange={(e) =>
                            setCustomPrices({ ...customPrices, [l.id]: Number(e.target.value) })
                          }
                          className="w-20 px-2 py-1 rounded bg-zinc-900 border border-zinc-700 text-xs text-right text-white"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-zinc-900/80 border border-zinc-800 rounded-xl p-4 space-y-2">
                  <div className="text-xs font-bold uppercase text-red-400">3. Top Announcement Banner</div>
                  <input
                    type="text"
                    value={announcement}
                    onChange={(e) => setAnnouncement(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-white"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
