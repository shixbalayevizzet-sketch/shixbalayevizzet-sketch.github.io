(() => {
  const facts = {
    introduction: {
      title: "A new signal",
      body: "Izzat Shikhbalayev is a Computer Engineering student at ADA University."
    },
    education: {
      title: "ADA University",
      body: "I’m a second-year Computer Engineering student at ADA University."
    },
    eapp: {
      title: "The EAPP chapter",
      body: "I completed the English for Academic and Professional Purposes (EAPP) program at ADA University."
    },
    programming: {
      title: "Programming",
      body: "Programming is one of my interests."
    },
    hardware: {
      title: "Computer technology & hardware",
      body: "I’m interested in computer technology and hardware."
    },
    software: {
      title: "Software development",
      body: "Software development is one of my interests."
    },
    learning: {
      title: "Continuous learning",
      body: "Continuous learning is important to me."
    },
    projectHardware: {
      title: "How Hardware Works — Construction of NOT, OR, and AND Gates",
      body: "An introductory hardware project focused on understanding how digital logic gates work. It demonstrates the construction of NOT, OR, and AND gates and introduces the basic principles of digital logic and computer hardware.",
      link: "https://youtu.be/oWGpAU7A4QU",
      linkLabel: "Watch Project"
    },
    projectHourOfCode: {
      title: "Hour of Code",
      body: "Project details will be added when I provide them."
    },
    projectRobotics: {
      title: "Robotics Project",
      body: "Project details will be added when I provide them."
    }
  };

  const levels = [
    {
      id: "beginning",
      title: "The Beginning",
      subtitle: "Wake the first signal",
      palette: "origin",
      spawn: { x: 105, y: 300 },
      mission: "Find the Welcome Beacon and press E to receive the first signal.",
      walls: [
        { x: 238, y: 177, w: 142, h: 78, label: "DATA RUINS", style: "ruin" },
        { x: 472, y: 382, w: 174, h: 68, label: "SLEEPING NODE", style: "node" },
        { x: 430, y: 123, w: 60, h: 42, label: "", style: "node" }
      ],
      objects: [
        { id: "welcome-beacon", kind: "terminal", x: 750, y: 300, label: "WELCOME BEACON", symbol: "IS", fact: "introduction" },
        { id: "campus-gate", kind: "portal", x: 884, y: 300, label: "CAMPUS GATE", unlock: "introduction" }
      ],
      collectibles: []
    },
    {
      id: "education",
      title: "Education World",
      subtitle: "Find the campus signal",
      palette: "campus",
      spawn: { x: 108, y: 390 },
      mission: "Explore the campus and reach the ADA University building entrance.",
      walls: [
        { x: 592, y: 158, w: 248, h: 174, label: "ADA UNIVERSITY", style: "building" },
        { x: 278, y: 186, w: 126, h: 52, label: "QUAD", style: "garden" },
        { x: 395, y: 445, w: 130, h: 36, label: "", style: "bench" },
        { x: 146, y: 166, w: 42, h: 84, label: "", style: "tree" },
        { x: 478, y: 167, w: 42, h: 84, label: "", style: "tree" }
      ],
      objects: [
        { id: "ada-entrance", kind: "terminal", x: 715, y: 374, label: "ADA UNIVERSITY", symbol: "ADA", fact: "education" },
        { id: "language-gate", kind: "portal", x: 886, y: 510, label: "LANGUAGE HALL", unlock: "education" }
      ],
      collectibles: []
    },
    {
      id: "eapp",
      title: "EAPP Challenge",
      subtitle: "Reassemble the lost word",
      palette: "language",
      spawn: { x: 98, y: 310 },
      mission: "Collect the five floating letters, then solve the word at the Language Console.",
      walls: [
        { x: 282, y: 190, w: 92, h: 42, label: "", style: "desk" },
        { x: 452, y: 371, w: 112, h: 44, label: "", style: "desk" },
        { x: 612, y: 173, w: 86, h: 40, label: "", style: "desk" },
        { x: 748, y: 392, w: 46, h: 96, label: "SHELF", style: "shelf" }
      ],
      objects: [
        { id: "language-console", kind: "puzzle", x: 850, y: 300, label: "LANGUAGE CONSOLE", puzzle: "word" },
        { id: "tech-gate", kind: "portal", x: 889, y: 514, label: "TECH WORLD", unlock: "eapp" }
      ],
      collectibles: [
        { id: "letter-l", x: 236, y: 157, letter: "L" },
        { id: "letter-e", x: 414, y: 447, letter: "E" },
        { id: "letter-a", x: 552, y: 276, letter: "A" },
        { id: "letter-r", x: 676, y: 145, letter: "R" },
        { id: "letter-n", x: 725, y: 320, letter: "N" }
      ]
    },
    {
      id: "tech",
      title: "Tech World",
      subtitle: "Trace the interests",
      palette: "tech",
      spawn: { x: 94, y: 302 },
      mission: "Inspect all four tech stations, then solve the AND-gate challenge.",
      walls: [
        { x: 338, y: 156, w: 124, h: 73, label: "CIRCUIT BANK", style: "circuit" },
        { x: 530, y: 375, w: 142, h: 74, label: "SERVER RACK", style: "server" },
        { x: 722, y: 143, w: 86, h: 62, label: "CHIP", style: "chip" },
        { x: 248, y: 420, w: 86, h: 38, label: "", style: "bench" }
      ],
      objects: [
        { id: "programming-station", kind: "terminal", x: 222, y: 266, label: "CODE STATION", symbol: "</>", fact: "programming" },
        { id: "hardware-station", kind: "terminal", x: 446, y: 330, label: "CIRCUIT CORE", symbol: "HW", fact: "hardware" },
        { id: "software-station", kind: "terminal", x: 649, y: 271, label: "BUILD STATION", symbol: "{ }", fact: "software" },
        { id: "learning-station", kind: "terminal", x: 776, y: 431, label: "SIGNAL TREE", symbol: "↗", fact: "learning" },
        { id: "and-console", kind: "puzzle", x: 825, y: 244, label: "AND GATE", puzzle: "logic" },
        { id: "lab-gate", kind: "portal", x: 890, y: 300, label: "PROJECT LAB", unlock: "tech" }
      ],
      collectibles: []
    },
    {
      id: "lab",
      title: "Project Lab",
      subtitle: "Open the project archive",
      palette: "lab",
      spawn: { x: 104, y: 310 },
      mission: "Explore all three project stations to open the final archive.",
      walls: [
        { x: 150, y: 153, w: 146, h: 45, label: "WORKBENCH", style: "bench" },
        { x: 399, y: 426, w: 164, h: 45, label: "WORKBENCH", style: "bench" },
        { x: 664, y: 151, w: 132, h: 47, label: "WORKBENCH", style: "bench" },
        { x: 370, y: 196, w: 40, h: 82, label: "", style: "rack" },
        { x: 595, y: 337, w: 39, h: 85, label: "", style: "rack" }
      ],
      objects: [
        { id: "hardware-project", kind: "artifact", x: 228, y: 288, label: "LOGIC GATES", symbol: "AND", fact: "projectHardware" },
        { id: "hour-project", kind: "artifact", x: 489, y: 322, label: "HOUR OF CODE", symbol: "?", fact: "projectHourOfCode" },
        { id: "robotics-project", kind: "artifact", x: 726, y: 286, label: "ROBOTICS", symbol: "R", fact: "projectRobotics" },
        { id: "archive-gate", kind: "portal", x: 888, y: 510, label: "FINAL ARCHIVE", unlock: "lab" }
      ],
      collectibles: []
    },
    {
      id: "final",
      title: "Who Is Izzat?",
      subtitle: "The final chapter",
      palette: "final",
      spawn: { x: 108, y: 300 },
      mission: "Reach the Archive Core and interact to complete your journey.",
      walls: [
        { x: 280, y: 163, w: 116, h: 60, label: "MEMORY", style: "node" },
        { x: 474, y: 385, w: 126, h: 66, label: "SIGNAL", style: "node" },
        { x: 675, y: 156, w: 108, h: 57, label: "ORIGIN", style: "node" }
      ],
      objects: [
        { id: "archive-core", kind: "final", x: 790, y: 300, label: "ARCHIVE CORE", symbol: "IS" }
      ],
      collectibles: []
    }
  ];

  window.IzzatGameData = { levels, facts };
})();
