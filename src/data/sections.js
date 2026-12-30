
import { projects } from "./projects";

export const sections = [
  {
    id: "home",
    name: "Home",
    slides: [
      {
        eyebrow: "WELCOME TO MY PORTFOLIO",
        title: "Turning Ideas Into Digital Experiences.",
        role: "Frontend Developer",
        description:
          "I build modern, interactive and user-friendly web experiences with a focus on clean design and meaningful functionality.",
        animation: "slide",
        tags: ["React", "JavaScript", "Frontend Development"],
      },
      {
        eyebrow: "A LITTLE ABOUT ME",
        title: "Curious Mind. Creative Developer.",
        role: "Problem Solver",
        description:
          "I enjoy exploring new technologies, solving problems and transforming ideas into practical digital products.",
        animation: "zoom",
        tags: ["Learning", "Building", "Creating"],
      },
    ],
  },

  {
    id: "about",
    name: "About",
    slides: [
      {
        eyebrow: "WHO AM I?",
        title: "A Developer With a Creative Mind.",
        role: "Computer Science Student",
        description:
          "I'm a Computer Science and Engineering student passionate about web development, technology and creating useful digital solutions.",
        animation: "flip",
        tags: ["CSE Student", "Web Developer"],
      },
      {
        eyebrow: "MY JOURNEY",
        title: "Learning, Building and Growing.",
        role: "Continuous Learner",
        description:
          "My journey started with curiosity about how websites work and gradually evolved into building complete web applications.",
        animation: "vertical",
        tags: ["Self Learning", "Projects"],
      },
      {
        eyebrow: "MY APPROACH",
        title: "Understand. Create. Improve.",
        role: "Growth Mindset",
        description:
          "I believe in learning by building, experimenting with ideas and continuously improving my development skills.",
        animation: "zoom",
        tags: ["Creativity", "Consistency"],
      },
      {
        eyebrow: "BEYOND CODE",
        title: "A Mix of Logic and Creativity.",
        role: "Creative Thinker",
        description:
          "I enjoy combining logical thinking with creativity to make experiences that are both functional and visually engaging.",
        animation: "slide",
        tags: ["Problem Solving", "Design"],
      },
    ],
  },

  {
    id: "skills",
    name: "Skills",
    slides: [
      {
        eyebrow: "FRONTEND DEVELOPMENT",
        title: "Building Beautiful Interfaces.",
        role: "Frontend Stack",
        description:
          "HTML, CSS, JavaScript, ReactJS, Tailwind CSS and Bootstrap.",
        animation: "zoom",
        tags: ["HTML5", "CSS3", "JavaScript", "ReactJS", "Tailwind", "Bootstrap"],
      },
      {
        eyebrow: "BACKEND DEVELOPMENT",
        title: "Powering the Experience.",
        role: "Backend Stack",
        description:
          "Node.js, Express.js, REST APIs, MongoDB and authentication integrations.",
        animation: "flip",
        tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JWT"],
      },
      {
        eyebrow: "TOOLS & TECHNOLOGIES",
        title: "The Tools Behind My Work.",
        role: "Development Tools",
        description:
          "Git, GitHub, Cloudinary, Razorpay, Google OAuth and other development tools.",
        animation: "vertical",
        tags: ["Git", "GitHub", "Cloudinary", "Razorpay", "OAuth"],
      },
    ],
  },

 
  {
    id: "projects",
    name: "Projects",
    slides: projects,
  },


  {
    id: "experience",
    name: "Experience",
    slides: [
      {
        eyebrow: "OPEN SOURCE",
        title: "GirlScript Summer of Code.",
        role: "Open Source Contributor",
        description:
          "Participated in GirlScript Summer of Code and contributed to open-source projects through merged pull requests.",
        animation: "vertical",
        tags: ["Open Source", "GitHub", "Pull Requests"],
      },
      {
        eyebrow: "MY DEVELOPMENT JOURNEY",
        title: "Every Project Is a New Lesson.",
        role: "Growing Developer",
        description:
          "From learning the fundamentals to building full-stack applications, every experience has helped me improve.",
        animation: "zoom",
        tags: ["Learning", "Development", "Growth"],
      },
    ],
  },

  {
    id: "contact",
    name: "Contact",
    slides: [
      {
        eyebrow: "LET'S CONNECT",
        title: "Have an Idea? Let's Build It.",
        role: "Open to Opportunities",
        description:
          "Feel free to reach out for collaborations, opportunities or simply to connect and exchange ideas.",
        animation: "slide",
        tags: ["Collaboration", "Opportunities"],
      },
    ],
  },
];
