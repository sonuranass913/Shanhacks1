import React, { useState, useEffect } from 'react';

const ADMIN_EMAIL = 'sonuranass913@gmail.com';
const ADMIN_PASS = 'Indian@123';
const UPI_ID = '9321517566@ybl';
const WHATSAPP_NUM = '919321517566';

function generateUnlockCode(email, levelId) {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!cleanEmail) return '';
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
  const part1 = Math.abs(h1).toString(36).toUpperCase().padStart(4, 'X').slice(0, 4);
  const part2 = Math.abs(h2).toString(36).toUpperCase().padStart(4, '9').slice(0, 4);
  return `SHAN-${part1}-${part2}`;
}

const LEVELS_DATA = [
  {
    id: 1,
    free: true,
    defaultPrice: 0,
    badge: 'Beginner',
    duration: '45 Mins',
    title: {
      en: 'Level 1: Ethical Hacking & Cyber Fundamentals',
      hi: 'Level 1: Ethical Hacking aur Cyber Basics'
    },
    subtitle: {
      en: 'CIA Triad, Hacker Types, Legal Rules & Lab Setup',
      hi: 'CIA Triad, Hackers ke Types, Cyber Laws aur Lab Setup'
    },
    chapters: [
      {
        id: '1.1',
        title: {
          en: 'What is Ethical Hacking & Types of Hackers',
          hi: 'Ethical Hacking Kya Hai aur Hackers ke Types'
        },
        content: {
          en: 'Ethical hacking is the authorized practice of bypassing system security to identify potential data breaches and threats in a network. Unlike malicious attackers, ethical hackers work with written permission from system owners to fix vulnerabilities before criminals exploit them.\n\nHackers are categorized into three primary hats: White Hat (authorized security professionals), Black Hat (cybercriminals breaking laws for profit or damage), and Grey Hat (hackers who probe systems without permission but usually report bugs without malicious intent).',
          hi: 'Ethical hacking ka matlab hai system owner ki written permission lekar network aur apps ki kamzoriyan (vulnerabilities) dhoondhna, taaki criminal hackers unka galat fayda na utha sakein.\n\nHackers mainly 3 types ke hote hain: White Hat (legal cybersecurity experts), Black Hat (illegal kaam karne wale cybercriminals), aur Grey Hat (jo bina permission check karte hain par usually nuksan nahi pahunchate).'
        },
        keyPoints: {
          en: [
            'Always get written authorization (Scope of Work) before testing any target.',
            'White Hat hackers follow responsible disclosure guidelines.',
            'Unauthorized scanning or login attempts are punishable under the IT Act.'
          ],
          hi: [
            'Kisi bhi website ya network ko test karne se pehle written permission zaroori hai.',
            'White Hat hackers bug milne par company ko safely report karte hain.',
            'Bina permission port scan ya password attack karna IT Act ke tahat crime hai.'
          ]
        },
        labCommand: 'whoami && hostname && uname -a',
        labOutput: 'shanhacks-lab\nkali-sec-node\nLinux kali-sec-node 6.8.11-amd64 #1 SMP PREEMPT_DYNAMIC Kali'
      },
      {
        id: '1.2',
        title: {
          en: 'The CIA Triad & Core Security Concepts',
          hi: 'CIA Triad aur Cybersecurity ke Core Pillars'
        },
        content: {
          en: 'Every security control in cybersecurity is built around the CIA Triad: Confidentiality, Integrity, and Availability.\n\nConfidentiality ensures only authorized users can read sensitive data (using encryption and strong authentication). Integrity ensures data cannot be tampered with in transit or storage (verified using cryptographic hashes like SHA-256). Availability ensures servers and applications stay online for legitimate users even during traffic spikes or DDoS attacks.',
          hi: 'Poori cybersecurity 3 main pillars par tiki hoti hai jise CIA Triad kehte hain: Confidentiality, Integrity, aur Availability.\n\nConfidentiality ka matlab hai data sirf authorized log hi padh sakein (Encryption). Integrity ka matlab hai beech mein koi data badal na sake (Hashing). Availability ka matlab hai website aur server 24/7 genuine users ke liye chalu rahein.'
        },
        keyPoints: {
          en: [
            'Confidentiality = Encryption & Access Control (AES-256, TLS).',
            'Integrity = File Hashing & Digital Signatures (SHA-256).',
            'Availability = Redundancy, Backups & DDoS Mitigation.'
          ],
          hi: [
            'Confidentiality ko encryption aur passwords se bachaya jata hai.',
            'Integrity check karne ke liye SHA-256 hash ka use hota hai.',
            'Availability ke liye load balancers aur backups lagaye jate hain.'
          ]
        },
        labCommand: 'echo "ShanHacks_Secure_File" | sha256sum',
        labOutput: '9f84c2a109e4b7d63c1a2e884f10b72c9d1e4a6f8b2c0d3e5f7a9b1c2d4e6f80  -'
      },
      {
        id: '1.3',
        title: {
          en: '5 Phases of Penetration Testing',
          hi: 'Penetration Testing ke 5 Zaroori Steps'
        },
        content: {
          en: 'Professional penetration testers follow a structured 5-phase methodology: 1) Reconnaissance (gathering public info), 2) Scanning & Enumeration (finding open ports and services), 3) Gaining Access (exploiting verified vulnerabilities), 4) Maintaining Access (testing persistence safely), and 5) Covering Tracks & Reporting (documenting every finding with remediation steps).',
          hi: 'Professional ethical hackers 5 steps mein kaam karte hain: 1) Reconnaissance (target ki public info nikalna), 2) Scanning (open ports aur services check karna), 3) Gaining Access (kamzori ka proof dikhana), 4) Maintaining Access (post-exploitation impact check karna), aur 5) Reporting (company ko fix karne ka solution dena).'
        },
        keyPoints: {
          en: [
            'Reconnaissance takes up nearly 40% of a real-world pentest.',
            'Never skip documentation—the final report is what clients pay for.',
            'VirtualBox or VMware with Kali Linux is the standard safe home lab.'
          ],
          hi: [
            'Asli hacking mein 40% time sirf Reconnaissance (info gathering) mein lagta hai.',
            'Client ko sabse zyada value clear Vulnerability Report se milti hai.',
            'Practice hamesha VirtualBox/VMware mein Kali Linux par hi karein.'
          ]
        },
        labCommand: 'curl -I https://example.com',
        labOutput: 'HTTP/2 200\ncontent-type: text/html; charset=UTF-8\nserver: ECS (dcb/7F84)\ncache-control: max-age=604800'
      }
    ],
    quiz: [
      {
        q: { en: 'Which hacker type works legally with written permission?', hi: 'Kaunsa hacker written permission lekar legally kaam karta hai?' },
        options: { en: ['Black Hat', 'White Hat', 'Script Kiddie', 'Hacktivist'], hi: ['Black Hat', 'White Hat', 'Script Kiddie', 'Hacktivist'] },
        answer: 1,
        explanation: { en: 'White Hat hackers are authorized cybersecurity professionals who help organizations fix flaws.', hi: 'White Hat hackers legal experts hote hain jo companies ki security strong karte hain.' }
      },
      {
        q: { en: 'What does the "I" in CIA Triad stand for?', hi: 'CIA Triad mein "I" ka kya matlab hai?' },
        options: { en: ['Internet', 'Identity', 'Integrity', 'Intrusion'], hi: ['Internet', 'Identity', 'Integrity', 'Intrusion'] },
        answer: 2,
        explanation: { en: 'Integrity ensures data remains accurate and unaltered.', hi: 'Integrity ensure karta hai ki data ke saath koi chhed-chhad na hui ho.' }
      },
      {
        q: { en: 'Which phase comes FIRST in ethical hacking?', hi: 'Ethical hacking mein sabse PEHLA step kaunsa hota hai?' },
        options: { en: ['Scanning', 'Reconnaissance', 'Gaining Access', 'Reporting'], hi: ['Scanning', 'Reconnaissance', 'Gaining Access', 'Reporting'] },
        answer: 1,
        explanation: { en: 'Reconnaissance (information gathering) is always the first phase.', hi: 'Reconnaissance yani target ke baare mein jaankari ikattha karna pehla step hai.' }
      },
      {
        q: { en: 'Which tool verifies file integrity using cryptographic hashes?', hi: 'File ki integrity check karne ke liye kaunsa command use hota hai?' },
        options: { en: ['sha256sum', 'ping', 'mkdir', 'cd'], hi: ['sha256sum', 'ping', 'mkdir', 'cd'] },
        answer: 0,
        explanation: { en: 'sha256sum computes a unique hash fingerprint to detect any modification.', hi: 'sha256sum file ka unique fingerprint banata hai jisse badlav pakda jata hai.' }
      },
      {
        q: { en: 'What is mandatory before starting any penetration test?', hi: 'Kisi bhi penetration test ko shuru karne se pehle kya zaroori hai?' },
        options: { en: ['Fast Wi-Fi', 'Written Permission', 'Dark Theme', 'VPN Only'], hi: ['Fast Wi-Fi', 'Written Permission', 'Dark Theme', 'VPN Only'] },
        answer: 1,
        explanation: { en: 'Written authorization protects you legally and defines the exact testing scope.', hi: 'Written permission aapko legal protection deti hai aur testing ki limit तय karti hai.' }
      }
    ]
  },
  {
    id: 2,
    free: true,
    defaultPrice: 0,
    badge: 'Beginner',
    duration: '50 Mins',
    title: {
      en: 'Level 2: Networking, IP & TCP/IP Protocols',
      hi: 'Level 2: Networking, IP Address aur TCP/IP Protocols'
    },
    subtitle: {
      en: 'IPv4/IPv6, Ports, DNS, HTTP/HTTPS & Packet Flow',
      hi: 'IPv4/IPv6, Ports, DNS, HTTP/HTTPS aur Packet Flow'
    },
    chapters: [
      {
        id: '2.1',
        title: {
          en: 'IP Addresses, Subnets & MAC Addresses',
          hi: 'IP Address, Subnetting aur MAC Address'
        },
        content: {
          en: 'Every device on a network uses two primary identifiers: a physical MAC address burned into the network card (Layer 2) and a logical IP address assigned by the router or ISP (Layer 3).\n\nPrivate IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are used inside home and office Wi-Fi networks, while Public IPs route traffic across the global internet via NAT (Network Address Translation).',
          hi: 'Network par har device ke 2 addresses hote hain: ek physical MAC address (jo hardware mein fix hota hai) aur doosra logical IP address (jo router ya internet provider deta hai).\n\nGhar aur office ke andar Private IP (jaise 192.168.1.x) chalta hai, aur bahar internet par Public IP kaam karta hai.'
        },
        keyPoints: {
          en: [
            '127.0.0.1 is the loopback address (localhost) pointing to your own machine.',
            'MAC addresses are 48-bit hexadecimal values (e.g., 00:1A:2B:3C:4D:5E).',
            'NAT translates private internal IPs into a single public IP.'
          ],
          hi: [
            '127.0.0.1 ko localhost kehte hain jo aapke khud ke computer ko point karta hai.',
            'MAC address 48-bit ka hota hai aur local LAN mein device pehchanta hai.',
            'NAT technology ghar ke kai devices ko ek Public IP se internet chalane deti hai.'
          ]
        },
        labCommand: 'ip a || ifconfig',
        labOutput: 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST> mtu 1500\n        inet 192.168.1.42  netmask 255.255.255.0  broadcast 192.168.1.255'
      },
      {
        id: '2.2',
        title: {
          en: 'Essential Network Ports & Protocols',
          hi: 'Zaroori Network Ports aur Protocols'
        },
        content: {
          en: 'There are 65,535 TCP and UDP ports on a computer. Ports act like doors through which specific services communicate. Hackers inspect open ports to discover what software is running on a server.\n\nMust-know ports: Port 21 (FTP), Port 22 (SSH), Port 25 (SMTP), Port 53 (DNS), Port 80 (HTTP), Port 443 (HTTPS), Port 445 (SMB), and Port 3306 (MySQL).',
          hi: 'Computer mein total 65,535 ports hote hain jo darwazon ki tarah kaam karte hain. Har service ek fix port par chalti hai.\n\nSabse zaroori ports: 21 (FTP), 22 (SSH), 53 (DNS), 80 (HTTP), 443 (HTTPS), 445 (Windows SMB), aur 3306 (MySQL database).'
        },
        keyPoints: {
          en: [
            'TCP uses a 3-way handshake (SYN -> SYN-ACK -> ACK) for reliable delivery.',
            'UDP is faster and connectionless (used in DNS, gaming, and video streaming).',
            'Port 443 encrypts web traffic using TLS/SSL certificates.'
          ],
          hi: [
            'TCP reliable connection ke liye 3-way handshake (SYN, SYN-ACK, ACK) karta hai.',
            'UDP fast hota hai aur DNS ya live streaming mein use hota hai.',
            'Port 443 par HTTPS chalta hai jo data ko encrypt rakhta hai.'
          ]
        },
        labCommand: 'ss -tuln',
        labOutput: 'Netid State  Recv-Q Send-Q Local Address:Port Peer Address:Port\ntcp   LISTEN 0      128          0.0.0.0:22        0.0.0.0:*\ntcp   LISTEN 0      511          0.0.0.0:443       0.0.0.0:*'
      },
      {
        id: '2.3',
        title: {
          en: 'DNS Resolution & Packet Tracing',
          hi: 'DNS Kaise Kaam Karta Hai aur Packet Tracing'
        },
        content: {
          en: 'DNS (Domain Name System) acts like the phonebook of the internet, translating human-readable domains like shanhacks1.vercel.app into server IP addresses.\n\nUsing tools like dig, nslookup, and traceroute, security analysts inspect A records, MX (mail) records, NS (nameserver) records, and network hops between your device and the target server.',
          hi: 'DNS internet ki phonebook hai jo domain naam (jaise google.com) ko IP address mein badalta hai.\n\ndig aur nslookup commands se aap kisi domain ke A records, Mail (MX) servers, aur Nameservers ki jaankari nikal sakte hain.'
        },
        keyPoints: {
          en: [
            'A Record maps a domain to an IPv4 address; AAAA maps to IPv6.',
            'MX Records reveal which email provider a company uses.',
            'DNS cache poisoning redirects users to fake phishing servers.'
          ],
          hi: [
            'A Record domain ko IPv4 address se jodta hai.',
            'MX Record batata hai ki company ka email server kaunsa hai.',
            'DNS spoofing attack mein user ko nakli website par bhej diya jata hai.'
          ]
        },
        labCommand: 'nslookup example.com',
        labOutput: 'Server:  8.8.8.8\nAddress: 8.8.8.8#53\n\nNon-authoritative answer:\nName:    example.com\nAddress: 93.184.216.34'
      }
    ],
    quiz: [
      {
        q: { en: 'Which port is used for secure HTTPS web traffic?', hi: 'Secure HTTPS web traffic ke liye kaunsa port use hota hai?' },
        options: { en: ['Port 21', 'Port 80', 'Port 443', 'Port 22'], hi: ['Port 21', 'Port 80', 'Port 443', 'Port 22'] },
        answer: 2,
        explanation: { en: 'Port 443 is the standard port for encrypted HTTPS connections.', hi: 'Port 443 encrypted HTTPS traffic ke liye standard port hai.' }
      },
      {
        q: { en: 'What is the correct order of the TCP 3-way handshake?', hi: 'TCP 3-way handshake ka sahi sequence kya hai?' },
        options: { en: ['ACK -> SYN -> FIN', 'SYN -> SYN-ACK -> ACK', 'SYN -> ACK -> RST', 'FIN -> ACK -> SYN'], hi: ['ACK -> SYN -> FIN', 'SYN -> SYN-ACK -> ACK', 'SYN -> ACK -> RST', 'FIN -> ACK -> SYN'] },
        answer: 1,
        explanation: { en: 'Client sends SYN, server replies SYN-ACK, and client confirms with ACK.', hi: 'Client SYN bhejta hai, server SYN-ACK deta hai, aur client ACK se confirm karta hai.' }
      },
      {
        q: { en: 'Which IP address represents localhost?', hi: 'Localhost ko kaunsa IP address represent karta hai?' },
        options: { en: ['192.168.1.1', '8.8.8.8', '127.0.0.1', '255.255.255.0'], hi: ['192.168.1.1', '8.8.8.8', '127.0.0.1', '255.255.255.0'] },
        answer: 2,
        explanation: { en: '127.0.0.1 is the loopback IP pointing back to your own device.', hi: '127.0.0.1 loopback IP hai jo aapke apne system ko point karta hai.' }
      },
      {
        q: { en: 'How many total TCP ports exist on a computer?', hi: 'Ek computer mein total kitne TCP ports hote hain?' },
        options: { en: ['1,024', '8,080', '65,535', '32,768'], hi: ['1,024', '8,080', '65,535', '32,768'] },
        answer: 2,
        explanation: { en: 'Ports are 16-bit numbers ranging from 0 to 65,535.', hi: 'Ports 16-bit numbers hote hain jo 0 se 65,535 tak hote hain.' }
      },
      {
        q: { en: 'Which DNS record identifies mail servers for a domain?', hi: 'Kaunsa DNS record domain ke mail servers batata hai?' },
        options: { en: ['A Record', 'MX Record', 'CNAME', 'TXT Record'], hi: ['A Record', 'MX Record', 'CNAME', 'TXT Record'] },
        answer: 1,
        explanation: { en: 'MX (Mail Exchange) records route emails to the domain mail server.', hi: 'MX (Mail Exchange) record domain ke email server ka pata batata hai.' }
      }
    ]
  },
  {
    id: 3,
    free: true,
    defaultPrice: 0,
    badge: 'Beginner',
    duration: '60 Mins',
    title: {
      en: 'Level 3: Linux Command Line for Hackers',
      hi: 'Level 3: Hackers ke Liye Linux Command Line'
    },
    subtitle: {
      en: 'Kali Linux File System, Permissions, Bash & Grep',
      hi: 'Kali Linux File System, Permissions, Bash aur Grep'
    },
    chapters: [
      {
        id: '3.1',
        title: {
          en: 'Linux Directory Structure & Navigation',
          hi: 'Linux Directory Structure aur Terminal Navigation'
        },
        content: {
          en: 'Over 90% of cloud servers and hacking tools run on Linux. Unlike Windows drive letters (C:, D:), Linux starts from a single root directory (/).\n\nKey directories every hacker must know: /etc (system config & password hashes), /var/log (server access logs), /tmp (world-writable temporary folder often used in testing), /home (user folders), and /root (administrator home).',
          hi: 'Duniya ke 90% se zyada servers aur hacking tools Linux par chalte hain. Windows ke C: drive ki jagah Linux mein sab kuch root (/) se shuru hota hai.\n\nZaroori folders: /etc (config files), /var/log (system logs), /tmp (temporary files), /home (users), aur /root (super admin folder).'
        },
        keyPoints: {
          en: [
            'pwd prints your current directory; ls -la shows hidden files starting with a dot.',
            '/etc/passwd stores user account info; /etc/shadow stores hashed passwords.',
            'Use Tab key to auto-complete long filenames and commands.'
          ],
          hi: [
            'pwd aapka current folder dikhata hai; ls -la hidden files bhi dikhata hai.',
            '/etc/passwd mein user list hoti hai aur /etc/shadow mein password hashes.',
            'Terminal mein Tab dabane se command ya file naam auto-complete ho jata hai.'
          ]
        },
        labCommand: 'ls -la /etc/passwd /etc/hosts',
        labOutput: '-rw-r--r-- 1 root root  221 Dec 10 09:12 /etc/hosts\n-rw-r--r-- 1 root root 1842 Dec 10 09:12 /etc/passwd'
      },
      {
        id: '3.2',
        title: {
          en: 'Linux File Permissions (chmod & chown)',
          hi: 'Linux File Permissions (chmod aur chown)'
        },
        content: {
          en: 'Linux protects files with three permission types: Read (r = 4), Write (w = 2), and Execute (x = 1), applied to Owner, Group, and Others.\n\nFor example, chmod 755 script.sh gives the owner full rwx (4+2+1=7) rights, while group and others get r-x (4+1=5) read and execute rights. Misconfigured permissions (like 777) are a common privilege escalation flaw.',
          hi: 'Linux mein har file par 3 permissions hoti hain: Read (r = 4), Write (w = 2), aur Execute (x = 1), jo Owner, Group, aur Others par lagti hain.\n\nJaise chmod 755 script.sh ka matlab hai owner ko full (7
