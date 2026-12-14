// Everything on dylan.nguyen.ink, in one place. Phone and email stay off the page on purpose:
// they are on the PDF resume, and a public page is where scrapers collect them.
export const dylan = {
  name: "Dylan Nguyen",
  url: "https://dylan.nguyen.ink",
  linkedin: "https://www.linkedin.com/in/dylankha",
  location: "Portland, OR",
  // gated like Cardin's files; see lib/documents.ts
  resume: "/resume?for=dylan",
} as const;

export type Job = {
  id: string;
  short: string;
  org: string;
  role: string;
  place: string;
  dates: string;
  /** Which timeline feature stands for this job, Fusion-style. */
  feature: Feature;
  body: string[];
};

export type Feature =
  | "sketch"
  | "extrude"
  | "revolve"
  | "fillet"
  | "plane"
  | "fx"
  | "export"
  | "share";

// Newest first, as the page reads. The timeline orders them by start year instead.
export const jobs: Job[] = [
  {
    id: "opens",
    short: "OPEnS Lab",
    org: "OPEnS Lab, Oregon State University",
    role: "Project Lead / Mechanical Engineer",
    place: "Corvallis, OR",
    dates: "2024 – present",
    feature: "extrude",
    body: [
      "I lead a project developing new rain gauge technology for the lab's environmental sensing research. I design the mechanical parts in CAD and make them myself on 3D printers and manual machines, and I help with the PCB design and the C++ that runs it.",
      "I also set our quarterly goals, keep our clients updated, and write up our progress so it is ready for future patents and publications.",
    ],
  },
  {
    id: "curtiss-wright",
    short: "Curtiss-Wright",
    org: "Curtiss-Wright Corporation",
    role: "Co-op Intern",
    place: "Portland, OR",
    dates: "June – September 2026",
    feature: "revolve",
    body: [
      "I modeled and prototyped by-wire control systems for major vehicle manufacturers, on both industrial and consumer vehicles. I also designed and assembled fixtures for the assembly line and supported design reviews and DFMEA.",
    ],
  },
  {
    id: "usace",
    short: "Army Corps of Engineers",
    org: "U.S. Army Corps of Engineers",
    role: "Mechanical Engineering Technician",
    place: "Portland, OR",
    dates: "2023 – 2025",
    feature: "fillet",
    body: [
      "I helped plan large capital projects at hydroelectric sites along the Columbia River, and built detailed 1:1 digital models of the generating units from their original drawings.",
    ],
  },
];

export const education = {
  degree: "B.S. Mechanical Engineering",
  option: "Product Design and Manufacturing",
  school: "Oregon State University",
  dates: "2023 – present",
  gpa: "3.55",
  thesis:
    "Mission-Driven Design of an Autonomous Underwater Vehicle for Wave Energy Infrastructure Inspection",
  capstone: "DAMRC Mars Rover Drone for the University Rover Challenge 2027",
};

export const skills = [
  { name: "cad_cam", value: "Autodesk, Siemens NX" },
  { name: "manufacturing", value: "Manual machining, CNC, 3D printing" },
  { name: "analysis", value: "Finite element analysis" },
  { name: "programming", value: "C++, Python, Java, MATLAB" },
];
