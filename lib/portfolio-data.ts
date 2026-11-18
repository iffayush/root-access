export type ProjectResult = {
  label: string;
  value: string;
  method: string;
};

export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  status: "completed" | "in-progress";
  tags: readonly string[];
  results?: readonly ProjectResult[];
  repoUrl: string;
  imageName: string;
  imageWidth: number;
  imageHeight: number;
};

export type PaperAward = {
  /** Badge text, e.g. "1st Place". */
  place: string;
  event: string;
  /** Short event name for tight spaces (the rotating seal). */
  short: string;
  organizer: string;
  /** Only when the certificate states one. */
  date?: string;
  /** Scan of the certificate, viewable from the paper reader. */
  certificate?: { src: string; width: number; height: number };
};

export type Paper = {
  id: string;
  slug: string;
  title: string;
  date: string;
  category: string;
  status: "published" | "placeholder";
  summary: string;
  /** Public path of the PDF; papers without one are listed but not readable. */
  pdf?: string;
  /** Page count, shown before the document has loaded. */
  pages?: number;
  /** Recognition the paper won; shown as a badge on its row and in the reader. */
  award?: PaperAward;
};

export type CapabilityGroup = {
  id: string;
  title: string;
  menuLabel: string;
  description: string;
  skills: readonly string[];
  image: string;
};

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  status: "verified" | "placeholder";
  brandPrimary: string;
  brandSecondary: string;
  logo: "google";
};

export type PracticePlatform = {
  id: string;
  name: string;
  role: string;
  focus: string;
  platformUrl: string;
  brandPrimary: string;
  brandSecondary: string;
  logo: "bugcrowd" | "tryhackme" | "hackthebox" | "hacker101";
};

export const projects: readonly Project[] = [
  {
    id: "hearth",
    slug: "hearth",
    number: "01",
    title: "HEARTH",
    subtitle: "End-to-End Encrypted, Self-Hosted Private Forum",
    description:
      "Private, invite-only forum for small trusted groups that lives on its members' own devices — no company, no third-party accounts. Every member runs the same Python node; posts and photos are end-to-end encrypted with a libsodium group key, signed and hash-chained into per-member append-only logs so forged or altered entries are rejected, and synced through a hardened always-on home node reachable via port forwarding, WireGuard, or Tailscale Funnel.",
    status: "in-progress",
    tags: ["Python", "libsodium", "End-to-End Encryption", "Append-Only Logs", "Self-Hosted"],
    results: [
      {
        label: "Automated Tests",
        value: "500+",
        method: "pytest suite run in CI on Linux, Windows and macOS",
      },
    ],
    repoUrl: "https://github.com/iffayush/hearth",
    imageName: "hero_hearth.webp",
    imageWidth: 1280,
    imageHeight: 640,
  },
  {
    id: "aegis",
    slug: "aegis",
    number: "02",
    title: "AEGIS",
    subtitle: "Single-Binary Edge Proxy & Rate-Limiting Gate",
    description:
      "Single Go binary deployed as a reverse proxy in front of HTTP applications — inspecting requests, rate-limiting clients per IP and time window, and forwarding only what passes its SQL injection, XSS, and path traversal rules. Ships with an observe mode that audits would-be blocks, an enforce mode that applies them, and a built-in terminal UI.",
    status: "in-progress",
    tags: ["Go", "Reverse Proxy", "Rate Limiting", "Request Filtering", "Self-Hosted"],
    repoUrl: "https://github.com/iffayush/aegis",
    imageName: "dashboard_aegis.png",
    imageWidth: 1155,
    imageHeight: 1040,
  },
  {
    id: "aws-threat-detection",
    slug: "aws-threat-detection",
    number: "03",
    title: "AWS Threat Detection",
    subtitle: "Cloud Trail & VPC Log Analysis Pipeline",
    description:
      "Threat detection and incident response pipeline analyzing AWS CloudTrail and VPC Flow logs to detect suspicious activity mapped to MITRE ATT&CK techniques.",
    status: "completed",
    tags: ["AWS CloudTrail", "GuardDuty", "Python", "SIEM", "Detection Engineering"],
    repoUrl: "https://github.com/iffayush/AWS-Threat-Detection",
    imageName: "aws-architecture.png",
    imageWidth: 1337,
    imageHeight: 353,
  },
];

export type ExperienceEntry = {
  id: string;
  role: string;
  organisation: string;
  period: string;
  location: string;
  summary: string;
  tags?: readonly string[];
  status: "active" | "complete" | "placeholder";
};

// Zero fabrication: entries stay placeholders until Ayush supplies verified roles.
export const experience: readonly ExperienceEntry[] = [
  {
    id: "exp-01",
    role: "Software Engineer",
    organisation: "Raidcloud Technologies",
    period: "Aug 26' — Present",
    location: "India",
    summary: "Engineered and secured critical full-stack workflows for the core enterprise application, implementing stringent input validation pipelines and executing comprehensive dependency audits to neutralize vulnerabilities.",
    status: "active",
  },
  {
    id: "exp-02",
    role: "Domain Coordinator",
    organisation: "Google Developer Groups",
    period: "Mar 26' — Present",
    location: "Kolkata, India",
    summary: "Spearheading cloud architecture and DevOps initiatives for the GDG On-Campus chapter, driving technical enablement and championing modern infrastructure practices.",
    status: "active",
  },
  {
    id: "exp-03",
    role: "Creative Director & Founder",
    organisation: "Meridian Studio",
    period: "Sep 26' — Present",
    location: "India",
    summary: "An independent design studio crafting premium digital resources and scalable visual systems for modern creators, professionals, and digital brands.",
    status: "active",
  },
];

export const papers: readonly Paper[] = [
  {
    id: "paper-01",
    slug: "cyber-safe-education",
    title: "Cyber-Safe Education: Building a Secure and Responsible Digital Learning Ecosystem for Viksit Bharat",
    date: "Nov 26",
    category: "Security Education",
    status: "published",
    summary: "Essay on building a secure and responsible digital learning ecosystem for Viksit Bharat, opening with a real phishing chain — a fake free-Discord-Nitro link that hijacked accounts and spread itself through each victim's friend list.",
    pdf: "/papers/cyber-safe-education.pdf",
    pages: 6,
    // From the STCET Certificate of Participation (1st position); it states no date.
    award: {
      place: "1st Place",
      event: "Online Essay Writing Competition, National Education Day 2026",
      short: "National Education Day 2026",
      organizer: "NDLI Club, STCET with IEEE Student Branch & Chapters (CIS & IES), IEEE WIE Affinity Group & IIC",
      certificate: { src: "/papers/certificates/cyber-safe-education.webp", width: 1600, height: 1186 },
    },
  },
  {
    id: "paper-02",
    slug: "threat-detection-response",
    title: "AI-Based Network Security Threat Detection and Response",
    date: "May 26",
    category: "Network Security",
    status: "published",
    summary: "this report proposes an improved AI-driven network security threat detection and response architecture, rather than relying on a single convolutional model, the proposed system introduces a multi-model ensemble combining convolutional and anomaly-based detection to achieve precise threat coverage. Supported by external threat intelligence integration, along with a confidence-based triage layer to reduce the number of false positives, explainability mechanisms to support expert review, hierarchy based automated response actions and a continuous retraining feedback loop for sustained performance as threats evolve.",
    pdf: "/papers/threat-detection-response.pdf",
    pages: 12,
    // From the STCET Certificate of Appreciation, 14 May 2026.
    award: {
      place: "1st Place",
      event: "Report Writing Competition, National Technology Day 2026",
      short: "National Technology Day 2026",
      organizer: "Publication Cell, STCET with IEEE Student Branch, IIC & NDLI Club",
      date: "14 May 2026",
      certificate: { src: "/papers/certificates/threat-detection-response.webp", width: 1600, height: 1154 },
    },
  },
  {
    // Published 2026-11-09: owner confirmed the findings are remediated and
    // PowerDialer.ai cleared public disclosure.
    id: "paper-03",
    slug: "staging-backend-exposure",
    title: "Black-Box Penetration Test: Staging Backend Exposure Chain",
    date: "Jun 26",
    category: "Application Security",
    status: "published",
    summary: "Black-box penetration test of PowerDialer.ai's staging environment, identifying a chained vulnerability where an exposed API URL in client-side JavaScript (CVSS 5.3) led to discovery of a publicly accessible, unauthenticated backend (CVSS 7.5). Followed OWASP Testing Guide and PTES methodology; delivered a prioritized findings report with PoCs, remediation code, and a defense-in-depth IAM/tenant-isolation redesign to prevent recurrence.",
    pdf: "/papers/staging-backend-exposure.pdf",
    pages: 9,
  },
];

// Ayush: remove anything you cannot discuss in an interview.
export const capabilityGroups: readonly CapabilityGroup[] = [
  {
    id: "application-security",
    title: "Application Security",
    menuLabel: "Application Security",
    description: "Black-box pentesting and API vulnerability chaining, from recon to exploit path.",
    skills: [
      "Black-Box Web App Penetration Testing (OWASP, PTES)",
      "API Authentication & Authorization Flaw Analysis",
      "Vulnerability Chaining & Blast-Radius Assessment",
      "CVSS Scoring & Findings Reporting",
    ],
    image:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
  },
  {
    id: "cloud-security",
    title: "Cloud Security",
    menuLabel: "Cloud Security",
    description: "GCP/AWS misconfiguration discovery and IAM/network trust-boundary design.",
    skills: [
      "Cloud Run / IAM Ingress & Invoker Policy Hardening",
      "Multi-Tenant Authorization & Row-Level Security Design",
      "JWT-Based Identity Verification (Clerk, OAuth)",
      "Secrets & Environment Variable Exposure Audits",
    ],
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
  },
  {
    id: "offensive-tooling",
    title: "Offensive Tooling & Network Recon",
    menuLabel: "Offensive Tooling",
    description: "Custom-built tools for reconnaissance and protocol-level network analysis.",
    skills: [
      "Async Network Recon Tooling (Rust, Tokio)",
      "Port Scanning & Service Fingerprinting",
      "HTTP Fuzzing & Endpoint Enumeration (ffuf)",
      "Protocol-Level Traffic Analysis",
    ],
    image:
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
  },
  {
    id: "devsecops",
    title: "DevSecOps & Security Automation",
    menuLabel: "DevSecOps",
    description: "Building and deploying the defensive infrastructure that stops the bugs above.",
    skills: [
      "WAF Design & Deployment (Go, Coraza, Caddy)",
      "CI/CD Security Pipeline Integration",
      "Automated Vulnerability Reporting",
      "Security Tooling in Go & Python",
    ],
    image:
      "https://images.unsplash.com/photo-1504639725590-34d0984388bd?q=80&w=600&h=400&fit=crop&sat=-100&auto=format",
  },
];

export const certifications: readonly Certification[] = [
  {
    id: "google-cybersecurity",
    title: "Google Cybersecurity Certificate",
    issuer: "Google",
    date: "Nov 24",
    credentialUrl: "https://coursera.org/share/1e927bfe1f4c56e38cd00d922494fd36",
    status: "verified",
    brandPrimary: "#174ea6",
    brandSecondary: "#4285f4",
    logo: "google",
  },
];

export const practicePlatforms: readonly PracticePlatform[] = [
  {
    id: "bugcrowd",
    name: "Bugcrowd",
    role: "Security Researcher",
    focus: "Crowdsourced Security Research & Vulnerability Disclosure",
    platformUrl: "https://bugcrowd.com",
    brandPrimary: "#111415",
    brandSecondary: "#ff6900",
    logo: "bugcrowd",
  },
  {
    id: "tryhackme",
    name: "TryHackMe",
    role: "Hands-on Practice",
    focus: "Offensive & Defensive Security Labs",
    platformUrl: "https://tryhackme.com",
    brandPrimary: "#212c42",
    brandSecondary: "#e63f31",
    logo: "tryhackme",
  },
  {
    id: "hacker101",
    name: "Hacker101",
    role: "Hands-on Practice",
    focus: "Web Security & Capture The Flag (CTF)",
    platformUrl: "https://www.hacker101.com",
    brandPrimary: "#1a1a1a",
    brandSecondary: "#ff6600",
    logo: "hacker101",
  },
];
