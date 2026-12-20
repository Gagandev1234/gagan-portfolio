/**
 * Central place to edit portfolio content.
 * Before deploy: set your real email, GitHub URL, and LinkedIn URL below.
 * Place your resume PDF at: public/Gagan_Kumar_Resume.pdf
 */

export const profile = {
  name: "Gagan Kumar",
  role: "Full Stack Developer",
  tagline:
    "Building clean, scalable web applications with modern JavaScript technologies.",
  about: [
    "I am a Full Stack Developer and BCA graduate passionate about crafting reliable, user-focused web experiences.",
    "I work across the stack — from responsive interfaces with React and Next.js to APIs and databases with Node.js, Express, MySQL, and MongoDB.",
    "I enjoy turning ideas into polished products and continuously improving my craft through real projects.",
  ],
  // Replace with your real email before deployment
  email: "",
  location: "India",
  resumePath: "/Gagan_Kumar_Resume.pdf",
  social: {
    // Replace with your real profile URLs before deployment
    github: "",
    linkedin: "",
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const skills = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "MySQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
];

export const projects = [
  {
    title: "NeoMeet – Video Calling Application",
    description:
      "A real-time video calling and conferencing application built for seamless communication. NeoMeet enables users to create and join meetings with live audio-video streaming, powered by Socket.io for instant connectivity and a reliable full stack architecture.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io"],
  },
  {
    title: "PDF QR Generator – PDF Upload and QR Code Generator",
    description:
      "A web application that lets users upload PDF files and instantly generate QR codes for easy sharing and access. Designed with a clean interface and a smooth workflow for converting documents into scannable QR links.",
    tech: ["Next.js", "React.js", "JavaScript", "QR Code"],
  },
];

export const education = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    institution: "BCA Graduate",
    description:
      "Completed BCA with a focus on programming foundations, web development, and building practical software projects.",
  },
];

/** Add certificate entries here when you have them. Leave empty to hide the list. */
export const certificates = [];
