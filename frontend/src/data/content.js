// ─────────────────────────────────────────────────────────────
//  All portfolio content lives here. Edit this file to update
//  text, projects, experience or certificates — no JSX needed.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Abdullah Zayan",
  firstName: "Abdullah",
  lastName: "Zayan",
  title: "Software Engineer",
  roles: [
    "Full-Stack Developer",
    "IT & Network Engineer",
    "Data Analyst",
    "Quality & Audit",
  ],
  location: "Kuwait",
  status: "Open to new roles",
  photo: "/abdullah.jpg",
  cv: "/Abdullah-Zayan-CV.pdf",
  email: "abdullahzayan.my@gmail.com",
  phone: "+965 9881 7655",
  phoneHref: "tel:+96598817655",
  whatsapp: "https://wa.me/96598817655",
  linkedin: "https://www.linkedin.com/in/abdullah-zayan-",
  github: "https://github.com/AbdullahZayan",
  heroLine:
    "I build the software, run the infrastructure it lives on, and read the data it produces.",
  heroFacts: [
    { value: "100+", label: "users on an ERP I built alone" },
    { value: "5", label: "data centers managed" },
    { value: "99%", label: "network uptime" },
  ],
};

// The chapters drive the navbar, the background colour shift and the labels.
export const chapters = [
  { id: "hero", num: "00", name: "Hello", hue: "amber" },
  { id: "about", num: "01", name: "Origin", hue: "amber" },
  { id: "journey", num: "02", name: "The Journey", hue: "cyan" },
  { id: "toolkit", num: "03", name: "The Toolkit", hue: "cyan" },
  { id: "work", num: "04", name: "What I've Built", hue: "amber" },
  { id: "milestones", num: "05", name: "Milestones", hue: "cyan" },
  { id: "contact", num: "06", name: "Let's Talk", hue: "amber" },
];

export const about = {
  story:
    "Egyptian by roots, born and raised in Kuwait, trained as a software engineer in Malaysia. Today I write the code, keep the servers it runs on alive, and turn the numbers it produces into decisions. I like owning the whole system — not just one layer of it.",
  stats: [
    { value: 100, suffix: "+", label: "Users on my ERP" },
    { value: 50, suffix: "%", label: "Faster order processing" },
    { value: 5, suffix: "", label: "Data centers managed" },
    { value: 25, suffix: "%", label: "Saved on service contracts" },
  ],
  // Shown as a config line under the title: source · environment · build
  config: [
    { key: "source", value: "Egypt" },
    { key: "environment", value: "Kuwait" },
    { key: "build", value: "Malaysia" },
  ],
  route: [
    { stage: "source", place: "Egypt", note: "Egyptian roots" },
    { stage: "environment", place: "Kuwait", note: "Born & raised" },
    { stage: "build", place: "Johor Bahru, Malaysia", note: "B.Sc. Computer Science · UTM" },
    { stage: "production", place: "Kuwait", note: "Building & running real systems" },
  ],
};

export const experience = [
  {
    period: "2021 — 2026",
    role: "B.Sc. Computer Science (Software Engineering)",
    org: "Universiti Teknologi Malaysia",
    place: "Johor Bahru, Malaysia",
    type: "Education",
    points: [
      "CGPA 3.36 — Web Programming, OOP, Data Structures & Algorithms, AI and Networking.",
      "Final-year project registered as Intellectual Property by UTM Innovation.",
      "Led the ISS Egypt student community and hosted major university events as MC.",
    ],
  },
  {
    period: "Apr 2023 — Sep 2024",
    role: "Software Teaching Support",
    org: "UTM Project Grant · MOSTI",
    place: "Johor Bahru, Malaysia",
    type: "Part-time",
    points: [
      "Taught students programming fundamentals with Scratch.",
      "Ran one-on-one technical support sessions to unblock students.",
      "Learned to plan and deliver projects step by step through the SDLC.",
    ],
  },
  {
    period: "Sep 2025 — Feb 2026",
    role: "Implementation & Automation · Data Analysis",
    org: "Maxbit Company",
    place: "Kuwait",
    type: "Internship",
    points: [
      "Automated contract workflows with web forms and process builders — 40% less manual time.",
      "Turned raw datasets into business dashboards for data-driven decisions.",
      "Cleaned and analysed data in Python, visualised and reported in Power BI.",
    ],
  },
  {
    period: "Feb 2026 — Present",
    role: "Software Engineer / IT",
    org: "AL Roudhan Holding",
    place: "Kuwait",
    type: "Full-time",
    points: [
      "Built and deployed — on my own — a MERN ERP for work orders with a multi-phase MOI approval flow, used by 100+ staff; processing time cut by 50%.",
      "Run 5 data centers across Kuwait (servers, UPS, batteries, hardware inventory), keeping the traffic-camera network at 99% uptime.",
      "Lead a team of 10 monitoring operators and trained 20+ staff on the traffic-signal system.",
      "Audit contractor repairs and evaluate vendor quotations — 25% saved on maintenance contracts.",
    ],
  },
];

export const toolkit = [
  {
    title: "Full-Stack Development",
    tag: "Build",
    blurb:
      "MERN applications from database to UI — role-based access, approval workflows, PDF reports, file uploads, deployed even on offline LAN servers.",
    skills: ["React", "Next.js", "Node.js", "Express", "MongoDB", "JavaScript", "TypeScript", "PHP", "SQL", "HTML", "CSS"],
  },
  {
    title: "IT Infrastructure & Networking",
    tag: "Run",
    blurb:
      "Data-center operations across five sites: server and UPS monitoring, hardware inventory, incident escalation and network design with VLANs and routing.",
    skills: ["Data Centers", "Servers & UPS", "TCP/IP", "VLANs", "Static Routing", "Cisco Packet Tracer", "IoT"],
  },
  {
    title: "Data Analytics & Science",
    tag: "Understand",
    blurb:
      "From messy CSVs to executive dashboards — cleaning, analysing and visualising data to find where time and money are lost.",
    skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Excel", "SQL", "R"],
  },
  {
    title: "Quality, Audit & Delivery",
    tag: "Assure",
    blurb:
      "Checking every repair, comparing every quotation, writing the tender documents — and keeping teams trained so issues get solved, not escalated.",
    skills: ["QA", "Vendor Evaluation", "Tender Documentation", "Agile & Scrum", "Jira", "Git", "Postman", "Team Leadership"],
  },
];

export const marquee = [
  "React", "Node.js", "Express", "MongoDB", "Next.js", "TypeScript", "Python", "Pandas",
  "Power BI", "SQL", "Tailwind", "Git", "Postman", "Jira", "Cisco", "TCP/IP", "VLANs", "Excel",
];

export const projects = [
  {
    id: "erp",
    featured: true,
    title: "MOI Work Order Management System",
    kind: "ERP · Full-Stack",
    year: "2026",
    summary:
      "A full-stack ERP that replaced paper work orders across the company. Multi-phase MOI approval workflow, role-based access, automatic PDF reports, file uploads and location tracking — deployed on an offline on-premise LAN server so every workstation has secure access without internet.",
    metrics: [
      { value: "100+", label: "users" },
      { value: "−50%", label: "processing time" },
      { value: "0", label: "internet needed" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    preview: "workflow",
  },
  {
    id: "health",
    title: "HealthCare Storage System",
    kind: "Final-Year Project · MERN",
    badge: "IP registered by UTM Innovation",
    summary:
      "Secure medical-report management with heart-rate analysis, so patients and doctors can reach records and monitoring data from any device.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    preview: "heartbeat",
  },
  {
    id: "contracts",
    title: "Contract Automation & Analytics",
    kind: "Data · Automation",
    summary:
      "Pipeline that extracts and analyses the contract lifecycle. Found manual validation delaying 22% of contracts, then added tracking that flags high-risk contracts before they expire.",
    stack: ["Python", "Pandas", "NumPy", "Power BI", "Excel"],
    preview: "bars",
  },
  {
    id: "attrition",
    title: "Employee Attrition Analysis",
    kind: "Data Analysis",
    summary:
      "Analysed 1,470 employee records and showed turnover concentrating in younger, lower-income and overtime-heavy groups — with retention actions for each.",
    stack: ["Python", "Pandas", "Seaborn", "Power BI"],
    preview: "donut",
  },
  {
    id: "shop",
    title: "E-Commerce Tech Store",
    kind: "Full-Stack · MERN",
    summary:
      "Responsive online store with secure authentication, product catalogue and cart, built end to end on the MERN stack.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    preview: "shop",
  },
  {
    id: "network",
    title: "Campus Network Simulation",
    kind: "Networking",
    summary:
      "Designed and simulated a small campus network with VLANs and static routing so every department talks reliably.",
    stack: ["Cisco Packet Tracer", "TCP/IP", "VLANs", "Static Routing"],
    preview: "topology",
  },
];

export const certificates = [
  {
    title: "Google Data Analytics",
    issuer: "Google · Coursera",
    date: "Oct 2025",
    image: "/certificates/google-data-analytics.jpg",
    file: "/certificates/google-data-analytics.pdf",
    verify: "https://coursera.org/verify/professional-cert/BNR71RHTJ4XC",
  },
  {
    title: "Data Analysis & Visualization with Power BI",
    issuer: "Microsoft · Coursera",
    date: "Nov 2025",
    image: "/certificates/microsoft-power-bi.jpg",
    file: "/certificates/microsoft-power-bi.pdf",
    verify: "https://coursera.org/verify/QNM3WRN8VI2K",
  },
  {
    title: "SQL: A Practical Introduction for Querying Databases",
    issuer: "IBM · Coursera",
    date: "Nov 2025",
    image: "/certificates/ibm-sql.jpg",
    file: "/certificates/ibm-sql.pdf",
    verify: "https://coursera.org/verify/ABH0Z6R71TQ0",
  },
  {
    title: "Network Addressing & Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    date: "May 2026",
    image: "/certificates/cisco-network-addressing.jpg",
    file: "/certificates/cisco-network-addressing.pdf",
  },
  {
    title: "Introduction to IoT & Digital Transformation",
    issuer: "Cisco Networking Academy",
    date: "May 2026",
    image: "/certificates/cisco-iot.jpg",
    file: "/certificates/cisco-iot.pdf",
  },
  {
    title: "Getting Started with Cisco Packet Tracer",
    issuer: "Cisco Networking Academy",
    date: "Nov 2026",
    image: "/certificates/cisco-packet-tracer.jpg",
    file: "/certificates/cisco-packet-tracer.pdf",
  },
  {
    title: "Finance Data Analysis & Analytics",
    issuer: "Udemy · MTF Institute",
    date: "Dec 2025",
    image: "/certificates/udemy-finance-data.jpg",
    file: "/certificates/udemy-finance-data.pdf",
    verify: "https://ude.my/UC-a7d09898-8c74-42ce-b2bd-d121a87cc1d2",
  },
];

export const courses = [
  "Python & Computer Vision + LLM Workshop (UTM)",
  "MERN Stack — React, Node, Express & MongoDB",
  "Professional Certificate in DevOps",
  "Professional in Agile and Scrum",
  "Python for Data Science & Machine Learning",
  "Master Python with NumPy for Data Science",
];

export const awards = [
  {
    title: "Top 10 — RESM Symposium",
    detail: "Iskandar Puteri Low Carbon Monitoring & Management System",
  },
  {
    title: "Intellectual Property",
    detail: "HealthCare Storage System registered by UTM Innovation",
  },
  {
    title: "Community Leader",
    detail: "Led ISS Egypt at UTM · MC for major university events",
  },
];
