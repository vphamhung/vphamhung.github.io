export const navigation = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const awards = [
  {
    year: "2025–2026",
    award: "First Prize",
    event: "School-level Physics Olympiad",
  },
  {
    year: "2024–2025",
    award: "Consolation Prize",
    event: "School-level Physics Olympiad",
  },
  {
    year: "2023–2024",
    award: "Consolation Prize",
    event: "Cluster-level Physics Olympiad",
  },
];

export const projects = [
  {
    number: "01",
    name: "Gesture-Controlled 3D Satellite Viewer",
    category: "Aerospace · Interactive 3D",
    image: "/assets/art/satellite-viewer.svg",
    imageAlt: "Satellite model with orbit rings and a hand-tracking overlay",
    description:
      "A webcam-driven prototype for touchless inspection of 3D models. MediaPipe hand tracking maps gestures to model selection, translation, and rotation of rendered STL scenes, including Saturn V assembly and exploded views.",
    technologies: ["Python", "MediaPipe", "ModernGL", "OpenGL"],
    status: "Interactive demo · Prototype",
    href: "https://github.com/vphamhung/gesture-controlled-3d-satellite-viewer",
    visual: "satellite",
    featured: true,
  },
  {
    number: "02",
    name: "D.E.N.N.I.S.",
    subtitle: "Digital Engine, Not Necessarily Impressively Smart.",
    category: "Personal project · AI & software",
    image: "/assets/art/dennis-terminal.svg",
    imageAlt: "D.E.N.N.I.S. desktop assistant terminal",
    description:
      "A Python-based desktop technical assistant project. Its documented scope includes a desktop interface, provider routing, memory, and browser, file, and desktop tools.",
    technologies: ["Python", "Desktop GUI", "AI tooling"],
    status: "Personal software project",
    href: "https://github.com/vphamhung/D.E.N.N.I.S-project",
    visual: "dennis",
  },
  {
    number: "03",
    name: "TVC V1 — Rocket Attitude Visualization",
    category: "Aerospace · Sensor visualization",
    description:
      "A desk-scale visualization prototype using an ESP32 and MPU6050 to stream roll and pitch readings to a Python VPython scene. The 3D rocket follows the sensor's absolute orientation after startup calibration; the project visualizes attitude and does not actuate a thrust-vector mechanism.",
    technologies: ["ESP32", "MPU6050", "Python", "VPython"],
    status: "Desk-scale prototype · Visualization",
    visual: "tvc",
  },
  {
    number: "04",
    name: "Trillo v1",
    category: "Music learning · Early version",
    image: "/assets/art/trillo-piano.svg",
    imageAlt: "Piano staff and keyboard with a highlighted note",
    description:
      "An early Trillo iteration with a note-recognition exercise and a virtual piano interface, including piano audio playback.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Earlier version",
    href: "https://github.com/vphamhung/trillo-v1",
    visual: "trillo-old",
  },
];

export const videoTopics = [
  {
    number: "01",
    title: "RC aircraft kit assembly",
    detail: "Video link to be added",
    visual: "aircraft",
  },
  {
    number: "02",
    title: "CAD design walkthroughs",
    detail: "Fusion 360 · CATIA",
    visual: "cad",
  },
  {
    number: "03",
    title: "Engineering project demos",
    detail: "Technical explorations",
    visual: "project",
  },
];
