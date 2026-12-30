
const projectData = [
  {
    title: "ExamIO",
    role: "Online Examination Platform",
    description:
      "An online examination platform designed to make assessments and exam management easier.",
    animation: "slide",
    tags: ["React", "Node.js", "MongoDB"],
    link: "https://examio-rust.vercel.app/",
    previewUrl: "https://examio-rust.vercel.app/",
    github: "https://github.com/nikita-9112/Examio",
  },
  {
    title: "TravelWorld",
    role: "Travel & Property Listing Platform",
    description:
      "An Airbnb-inspired application where users can explore, create and manage property listings.",
    animation: "zoom",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    link: "https://airbnbproject-6o2h.onrender.com/listing",
    previewUrl: "https://airbnbproject-6o2h.onrender.com/listing",
    github: "https://github.com/nikita-9112/TravelWorld",
  },
  {
    title: "AdsPulse",
    role: "Google Ads Analytics Platform",
    description:
      "A platform for connecting Google Ads, analyzing campaign performance and generating insightful reports.",
    animation: "flip",
    tags: ["React", "Node.js", "Google Ads API", "OAuth 2.0"],
    link: "https://ads-pulse-delta.vercel.app/",
    previewUrl: "https://ads-pulse-delta.vercel.app/",
    github: "https://github.com/nikita-9112/AdsPulse",
  },
  {
    title: "TokenWise",
    role: "AI Cost Optimization Platform",
    description:
      "An AI workload cost estimation and optimization platform that helps compare model pricing across multiple providers.",
    animation: "vertical",
    tags: ["React", "AI", "API Integration", "Cost Optimization"],
    link: "https://token-wise-one.vercel.app/",
    previewUrl: "https://token-wise-one.vercel.app/",
    github: "https://github.com/nikita-9112/TokenWise",
  },
  {
    title: "Noor Restaurant",
    role: "Restaurant Website",
    description:
      "A modern restaurant website designed to showcase the restaurant and provide an engaging browsing experience.",
    animation: "fade",
    tags: ["React", "JavaScript", "CSS"],
    link: "https://noir-restaurant-green.vercel.app/",
    previewUrl: "https://noir-restaurant-green.vercel.app/",
    github: "https://github.com/nikita-9112/Noir-restaurant",
  },
];

export const projects = projectData.map((project, index) => ({
  ...project,
  eyebrow: `FEATURED PROJECT ${String(index + 1).padStart(2, "0")}`,
  animation: project.animation || "slide",
  tags: project.tags || [],
}));
