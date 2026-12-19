// The dual-track timeline: company eras on one track, the projects built
// during each era on the other. Kept chronological here, 2013 → now; the
// section renders it newest first.

export interface FeaturedStory {
  problem: string
  approach: string
  outcome: string
}

export interface TimelineProject {
  id: string
  title: string
  summary: string
  tech: string[]
  /** Consulting work: who it was for. Rendered as a kicker above the title. */
  client?: string
  /** At most one per era. Featured cards show the whole story; the rest show only its outcome. */
  featured?: boolean
  story?: FeaturedStory
  link?: string
}

export interface TimelineEra {
  id: string
  /** Defaults to "work". Education eras render highlights, not project cards. */
  kind?: "work" | "education"
  company: string
  role: string
  start: string
  end: string
  years: string
  summary: string
  projects?: TimelineProject[]
  /** Education-only: short lines that ride the project track without fake cards. */
  highlights?: string[]
}

export const eras: TimelineEra[] = [
  {
    id: "unc",
    kind: "education",
    company: "UNC Chapel Hill",
    role: "B.S. Computer Science",
    start: "Aug 2013",
    end: "May 2017",
    years: "2013–2017",
    summary: "Graduated with a 3.78 GPA.",
    highlights: [
      "Interned at SAS in Cary my junior and senior years, doing tech support and some light coding.",
    ],
  },
  {
    id: "captech",
    company: "CapTech Ventures",
    role: "Senior Consultant / Developer Consultant",
    start: "Jul 2017",
    end: "Oct 2021",
    years: "2017–2021",
    summary:
      "Consulting for large banking and healthcare clients, from requirements through delivery.",
    projects: [
      {
        id: "deposit-exceptions",
        title: "Deposit exception processing engine",
        client: "Bank of America",
        summary:
          "Led the frontend for a deposit exception processing engine at Bank of America, and pitched in on the REST endpoints and backend services.",
        tech: ["Angular 10", "NG-ZORRO", "Akita"],
      },
      {
        id: "foreign-item",
        title: "Foreign item reconciliation engine",
        client: "Bank of America",
        summary:
          "Lead frontend developer on the rewrite of the engine that processes every foreign check Bank of America receives.",
        tech: ["Angular 6", "RxJS", "Spring Boot"],
      },
      {
        id: "premier-health",
        title: "Financial healthcare record management",
        client: "Premier Inc.",
        summary:
          "Built a healthcare record management system at Premier Inc. on a team of 11 developers.",
        tech: ["Angular 6", "Java", "Spring", "Docker"],
      },
    ],
  },
  {
    id: "tbol",
    company: "TBOL Inc.",
    role: "Full Stack Developer",
    start: "Nov 2021",
    end: "Feb 2022",
    years: "2021–2022",
    summary:
      "Full stack work on a next-generation global payments platform for The Bank of London.",
    projects: [
      {
        id: "payments-platform",
        title: "Global payments platform",
        summary:
          "Built React/Redux screens from design mockups, and laid the groundwork for a company-wide shared component library on bit.dev.",
        tech: ["React", "Redux", "bit.dev"],
      },
    ],
  },
  {
    id: "bofa",
    company: "Bank of America",
    role: "Vice President, Software Engineer III",
    start: "Feb 2022",
    end: "Mar 2025",
    years: "2022–2025",
    summary:
      "Led a team of three other frontend developers building security tooling. I also gave internal talks on frontend and mentored the developers around me.",
    projects: [
      {
        id: "cybersec-platform",
        title: "Cybersecurity operations platform",
        summary:
          "A React platform that 100+ security analysts use every day to research and respond to network threats.",
        tech: ["React", "Tailwind CSS", "OpenShift", "CI/CD"],
        featured: true,
        story: {
          problem:
            "Security analysts needed a fast, reliable way to research and respond to network threats. What existed was an on-prem proof of concept that couldn't scale and couldn't ship safely.",
          approach:
            "I led the frontend team: React and Tailwind for the app, a fully containerized OpenShift deployment in place of manual releases, and a CI/CD pipeline so every environment got the same release.",
          outcome:
            "Shipped to production inside the fiscal year and won a Platinum Award. 100+ analysts use it every day.",
        },
      },
    ],
  },
  {
    id: "lowes",
    company: "Lowe's Companies",
    role: "Senior Software Engineer",
    start: "Mar 2025",
    end: "Nov 2026",
    years: "2025–2026",
    summary:
      "IoT and RFID work for retail at scale, mostly quick proofs of concept that still had to pass a normal production review. I was the one who brought agentic tooling to the team, and it took our vulnerability fixes from 2–3 days to 1–2 hours.",
    projects: [
      {
        id: "rfid-poc",
        title: "RFID receiving-bay POC",
        summary:
          "Idea to working demo in two weeks: real-time EPC to UPC mapping over Kafka streams, with live visualization.",
        tech: ["React", "Kafka", "WebSockets", "Node.js"],
        featured: true,
        story: {
          problem:
            "Leadership needed to see whether RFID receiving could work in a real store bay, and they needed to see it in time for roadmap decisions.",
          approach:
            "I designed the user flow, the architecture, and the demo myself: EPC to UPC mapping in real time, Kafka stream processing, item enrichment, and live visualization. Agentic tooling made the build fast, and the code still went through normal review.",
          outcome:
            "A working POC two weeks after the idea came up, and it fed straight into product roadmap decisions.",
        },
      },
      {
        id: "iot-config",
        title: "IoT configuration platform rebuild",
        summary:
          "Turned a developer-only configuration tool into something business users run themselves.",
        tech: ["React", "TypeScript", "REST"],
        story: {
          problem:
            "Store configuration lived in a tool only developers could use, so every business change had to go through engineering.",
          approach:
            "I rebuilt the UI around the business user, with enough guardrails that letting them change store configurations on their own was safe.",
          outcome:
            "Business users manage store configurations on their own now, and fewer of those requests land on engineering.",
        },
      },
      {
        id: "digital-twin",
        title: "Digital Twin & 2D spatial visualization",
        summary:
          "BabylonJS digital twins for IoT POCs, plus a 2D spatial visualization tool I built from scratch for RFID lab testing.",
        tech: ["BabylonJS", "React", "Canvas"],
        story: {
          problem:
            "The RFID lab had no way to see where tags were being read, so exploring new use cases was stuck.",
          approach:
            "Integrated BabylonJS digital twins into several IoT POCs, and built a 2D spatial visualization tool from scratch for lab testing.",
          outcome:
            "The lab could start exploring new RFID use cases instead of waiting on tooling.",
        },
      },
      {
        id: "cycle-count",
        title: "Mainframe cycle-count modernization",
        summary:
          "Sole UI developer modernizing a mainframe cycle-count workflow. I ran a half-day war room with business stakeholders to make sure we gave users something better than what they had before, not just a copy/paste rewrite, and the early demos got good feedback from the Senior PM and VP.",
        tech: ["React", "TypeScript"],
      },
    ],
  },
  {
    id: "cyera",
    company: "Cyera",
    role: "Senior Security Engineer",
    start: "Nov 2026",
    end: "Present",
    years: "2026–Now",
    // EDIT-ME: add project cards here once there is work that can be talked about.
    summary: "Building out security tooling and a fully agentic SOC.",
  },
]
