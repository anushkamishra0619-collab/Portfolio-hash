import photo from "./assets/anushka-mishra.jpeg";

export const profile = {
  name: "Anushka Mishra",
  full: "Anushka Mishra",
  photo,
  github: "https://github.com/anushkamishra0619-collab",
  vercel: "https://vercel.com/bdcoe",
  linkedin: "https://www.linkedin.com/in/anushka-mishra-0ba91227a",
};

export const typingWords = ["websites.", "web applications.", "responsive interfaces.", "digital experiences."];

// Replace each repo with the exact repository URL from your GitHub
export const workshops = [
  {
    id: "web", door: "#f26b21", title: "Web development",
    blurb: "Responsive React interfaces built from scratch.",
    projects: [
      { name: "Seat Booking Reservation System", desc: "Live seat map and booking flow.", tech: ["React", "CSS3"], repo: profile.github },
      { name: "Weather Explorer", desc: "Search any city for current weather and forecast.", tech: ["React", "JavaScript"], repo: profile.github },
      { name: "This website", desc: "The portfolio you're looking at.", tech: ["React", "CSS3"], repo: profile.github },
    ],
  },
  {
    id: "ai", door: "#d85d20", title: "AI & chatbots",
    blurb: "Conversational interfaces that feel natural.",
    projects: [
      { name: "AI Chatbot", desc: "A chatbot with a clean chat interface.", tech: ["React", "JavaScript"], repo: profile.github },
    ],
  },
  {
    id: "civic", door: "#b94c1c", title: "Civic tech",
    blurb: "Tools built for real problems, from hackathons to the community.",
    projects: [
      { name: "CivicSync", desc: "Report and track local civic issues.", tech: ["React", "CSS3"], repo: profile.github },
      { name: "Shortest Distance Calculator", desc: "Finds the shortest path between locations.", tech: ["React", "JavaScript"], repo: profile.github },
    ],
  },
  {
    id: "games", door: "#f26b21", title: "Games & tools",
    blurb: "Small, playful builds to sharpen JavaScript.",
    projects: [
      { name: "Memory Blast Game", desc: "Card-matching game with score and timer.", tech: ["HTML", "CSS3", "JavaScript"], repo: profile.github },
    ],
  },
];

// Edit the years and text to match your real milestones
export const timeline = [
  { year: "2026", title: "Annveshna", text: "Participated and built a solution with my team." },
  { year: "2025", title: "Smart India Hackathon (SIH)", text: "Took part in India's national-level hackathon." },
  { year: "2024", title: "B.Tech CSE at AKGEC", text: "Started learning React, JavaScript, HTML and CSS." },
];