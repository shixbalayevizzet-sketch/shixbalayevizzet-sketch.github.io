(() => {
  const WORLD = {
    width: 960,
    height: 600,
    bounds: { left: 24, right: 936, top: 48, bottom: 576 },
    playerWidth: 18,
    playerHeight: 20,
    speed: 205,
    interactionRadius: 52
  };

  const locations = [
    {
      id: "ada",
      title: "ADA University",
      shortTitle: "ADA",
      area: { x: 28, y: 48, w: 382, h: 218 },
      color: "#78d8c0",
      objects: [
        {
          id: "ada-main-building",
          x: 194,
          y: 218,
          kind: "university",
          label: "ADA",
          title: "My University",
          body: ["ADA University", "I am currently a second-year Computer Engineering student at ADA University."]
        }
      ]
    },
    {
      id: "holberton",
      title: "Holberton School Azerbaijan",
      shortTitle: "Holberton",
      area: { x: 550, y: 48, w: 382, h: 218 },
      color: "#edb96f",
      objects: [
        {
          id: "holberton-field",
          x: 645,
          y: 217,
          kind: "desktop",
          label: "FIELD",
          title: "Computer Science",
          body: ["Holberton School Azerbaijan", "My field of study at Holberton School Azerbaijan was Computer Science."]
        },
        {
          id: "holberton-study",
          x: 742,
          y: 217,
          kind: "desktop",
          label: "STUDY DATES",
          title: "My Holberton Studies",
          body: ["November 2025 – November 2026", "I completed my Computer Science education at Holberton School Azerbaijan."]
        },
        {
          id: "holberton-hackathons",
          x: 839,
          y: 217,
          kind: "desktop",
          label: "HACKS",
          title: "Hackathon Participation",
          body: ["I participated in several hackathons organized at Holberton School Azerbaijan."]
        }
      ]
    },
    {
      id: "skills",
      title: "Skills & Interests",
      shortTitle: "Interests",
      area: { x: 28, y: 336, w: 382, h: 234 },
      color: "#9b8bea",
      objects: [
        { id: "interest-computer", x: 90, y: 443, kind: "computer",         label: "COMPUTER", title: "Computer Technology", body: ["I’m interested in computer technology."] },
        { id: "interest-hardware", x: 187, y: 443, kind: "circuit",         label: "HW", title: "Hardware", body: ["I’m interested in computer hardware."] },
        { id: "interest-software", x: 284, y: 443, kind: "code", label: "SOFTWARE", title: "Software Development", body: ["Software development is one of my interests."] },
        { id: "interest-learning", x: 373, y: 443, kind: "books",                 label: "BOOKS", title: "Continuous Learning", body: ["I value continuous learning."] }
      ]
    },
    {
      id: "projects",
      title: "Project Lab",
      shortTitle: "Projects",
      area: { x: 550, y: 336, w: 382, h: 234 },
      color: "#62cadd",
      objects: [
        {
          id: "project-inop",
          x: 625,
          y: 448,
          kind: "inop",
          label: "INOP",
          title: "INOP — Final Project",
          body: [
            "A collaborative final project developed by me and three friends at Holberton School Azerbaijan.",
            "INOP is a full-stack internal operations platform that brings recruitment / applicant-tracking workflows together with internal-audit workflows. Its documented scope includes candidate, job, and application management, alongside audit assignments, findings, actions, approvals, and reporting."
          ],
          note: "Team project · 4 members",
          link: "https://github.com/isgandarovusal/INOP.git",
          linkLabel: "View on GitHub"
        },
        {
          id: "project-hardware",
          x: 742,
          y: 448,
          kind: "logic",
          label: "LOGIC GATES",
          title: "Construction of NOT, OR, and AND Gates",
          body: ["An introductory hardware project demonstrating the construction and basic principles of NOT, OR, and AND logic gates."],
          link: "https://youtu.be/oWGpAU7A4QU",
          linkLabel: "Watch Project"
        },
        {
          id: "project-hour-of-code",
          x: 858,
          y: 448,
          kind: "hourOfCode",
          label: "HOUR OF CODE",
          title: "Hour of Code — Sharing Computer Science with the Community",
          body: [
            "As part of our SITE 1101 team project at ADA University, we organized an educational Hour of Code event to introduce community participants to computer science and basic algorithmic thinking. We used Microsoft MakeCode to make learning programming more engaging and accessible. The project gave us an opportunity to share our knowledge and encourage others to explore technology."
          ],
          coverImage: "images/hour-of-code/cover.svg",
          coverAlt: "Illustration of a coding activity, with a laptop displaying code beside a group learning together.",
          link: "https://youtu.be/AmBuxjAVLfs",
          linkLabel: "Watch Hour of Code Video"
        },
        {
          id: "project-robotics",
          x: 858,
          y: 512,
          kind: "robotics",
          label: "ROBOTICS",
          title: "Robotics — Autonomous Line-Following Robot",
          body: [
            "As part of our SITE 1101 team project, we worked with LEGO Mindstorms EV3 to build and program an autonomous robot inspired by the LEGO Artist Robot. The task was to develop a robot capable of detecting and following a predefined line. We explored motor control, sensor-based movement, and JavaScript programming to improve the robot's accuracy and movement. The project helped us gain practical experience in robotics, engineering, and problem-solving."
          ],
          coverImage: "images/robotics/cover.svg",
          coverAlt: "Illustration of a compact robot following a curved path using a line sensor.",
          link: "https://youtu.be/N8QrZCqCXjY",
          linkLabel: "Watch Robotics Video"
        }
      ]
    },
    {
      id: "final",
      title: "Final Room",
      shortTitle: "Final",
      area: { x: 410, y: 48, w: 140, h: 190 },
      color: "#78e2e7",
      objects: [
        {
          id: "journey-finale",
          x: 480,
          y: 132,
          kind: "final",
          label: "MY JOURNEY",
          title: "You discovered my journey!",
          body: [
            "Izzat Shikhbalayev",
            "Second-year Computer Engineering student at ADA University.",
            "Computer Science graduate of Holberton School Azerbaijan (November 2025 – November 2026).",
            "Participant in several hackathons organized at Holberton School Azerbaijan.",
            "Contributor to INOP, a final project developed by a team of four."
          ]
        }
      ]
    }
  ];

  const scenery = [
    { x: 49, y: 86, kind: "tree" }, { x: 368, y: 87, kind: "tree" },
    { x: 49, y: 238, kind: "tree" }, { x: 367, y: 237, kind: "tree" },
    { x: 580, y: 83, kind: "plant" }, { x: 904, y: 83, kind: "plant" },
    { x: 580, y: 239, kind: "plant" }, { x: 904, y: 239, kind: "plant" },
    { x: 49, y: 365, kind: "plant" }, { x: 365, y: 544, kind: "plant" },
    { x: 580, y: 544, kind: "plant" }, { x: 904, y: 365, kind: "plant" },
    { x: 416, y: 289, kind: "bench" }, { x: 544, y: 319, kind: "bench" }
  ];

  const obstacles = [
    { x: 74, y: 82, w: 244, h: 102 },
    { x: 612, y: 111, w: 68, h: 40 },
    { x: 708, y: 111, w: 68, h: 40 },
    { x: 804, y: 111, w: 68, h: 40 },
    { x: 391, y: 49, w: 14, h: 191 },
    { x: 555, y: 49, w: 14, h: 191 },
    { x: 405, y: 230, w: 40, h: 15 },
    { x: 515, y: 230, w: 40, h: 15 }
  ];

  const finalGate = { x: 445, y: 230, w: 70, h: 15 };
  const allObjects = locations.flatMap((location) =>
    location.objects.map((object) => ({ ...object, locationId: location.id, locationTitle: location.title }))
  );
  const requiredLocationIds = locations.filter((location) => location.id !== "final").map((location) => location.id);

  window.IzzatWorldData = { WORLD, locations, allObjects, obstacles, scenery, finalGate, requiredLocationIds };
})();
