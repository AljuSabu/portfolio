export const personalInfo = {
  name: "Alju Sabu",

  // Cycled by the typing effect in the Hero
  roles: [
    "React Developer",
    "Frontend Developer",
    "Full Stack (MERN & Next.js) Developer",
  ],

  // Short intro under the headline
  intro:
    "I build responsive web apps with React, Next.js, Node.js and MongoDB, from authentication and payment integration to role-based access and REST APIs.",

  location: "Kerala, India",
  email: "aljusabu444@gmail.com",
  github: "https://github.com/AljuSabu",
  linkedin: "https://www.linkedin.com/in/aljusabu-dev/",
  resumeUrl: "/Alju_Sabu_Full_Stack_Developer.pdf",

  // Small facts strip under the Hero
  stats: [
    { value: "4", label: "Projects built" },
    { value: "MERN", label: "& Next.js stack" },
    { value: "B.Sc.", label: "Computer Science" },
  ],

  // ---------- About section ----------
  about: [
    "I'm a frontend and full stack developer from Kerala, India. I build responsive web applications with React, Next.js, TypeScript, Node.js, Express and MongoDB, working across both the interface and the API behind it.",
    "My projects include authentication and role-based access, Razorpay payment integration, third-party API integration and RESTful APIs. I care about building scalable, user-friendly apps, and I'm always learning modern web technologies.",
  ],

  facts: [
    { label: "Location", value: "Kerala, India" },
    { label: "Focus", value: "Frontend & Full Stack" },
    { label: "Stack", value: "MERN & Next.js" },
    { label: "Education", value: "B.Sc. Computer Science" },
    { label: "Languages", value: "English, Malayalam" },
  ],

  // icon must be one of: shield, card, server, layout
  highlights: [
    {
      icon: "shield",
      title: "Auth & access control",
      text: "JWT authentication and role-based access for customer and admin workflows.",
    },
    {
      icon: "card",
      title: "Payments",
      text: "Razorpay checkout with backend order creation and payment verification.",
    },
    {
      icon: "server",
      title: "APIs",
      text: "RESTful APIs with Node.js, Express and MongoDB, plus third-party APIs through Next.js routes.",
    },
    {
      icon: "layout",
      title: "Responsive UI",
      text: "Responsive interfaces and admin dashboards built with React and Tailwind CSS.",
    },
  ],

  // ---------- Skills section ----------
  skills: [
    {
      title: "Frontend",
      layout: "wide",
      items: [
        { name: "React.js", icon: "react" },
        { name: "Next.js", icon: "next" },
        { name: "TypeScript", icon: "typescript" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "HTML5", icon: "html" },
        { name: "CSS3", icon: "css" },
        { name: "JavaScript (ES6+)", icon: "javascript" },
      ],
    },
    {
      title: "Backend",
      layout: "narrow",
      items: [
        { name: "Node.js", icon: "node" },
        { name: "Express.js", icon: "express" },
        { name: "REST APIs", icon: "api" },
        { name: "Next.js API Routes", icon: "route" },
      ],
    },
    {
      title: "Database",
      layout: "narrow",
      items: [
        { name: "MongoDB", icon: "mongodb" },
        { name: "Mongoose", icon: "mongoose" },
      ],
    },
    {
      title: "Tools & Platforms",
      layout: "wide",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "Postman", icon: "postman" },
        { name: "VS Code", icon: "vscode" },
        { name: "Vercel", icon: "vercel" },
        { name: "Render", icon: "render" },
        { name: "Netlify", icon: "netlify" },
      ],
    },
    {
      title: "Other",
      layout: "full",
      items: [
        { name: "JWT Authentication", icon: "jwt" },
        { name: "Razorpay Integration", icon: "razorpay" },
        { name: "Context API", icon: "context" },
        { name: "Responsive Design", icon: "responsive" },
      ],
    },
  ],

  // ----- Contact + Footer -----
  phone: "+91 8590183665",
  phoneHref: "tel:+918590183665",
  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",
  contact: {
    headline: ["Still scrolling?", "We need to"],
    headlineAccent: "talk.",
    lines: [
      "Hiring for a frontend role?",
      "Got a project in mind?",
      "Just want to say hi?",
    ],
    note: "Every good project starts with a message.",
    noteAccent: "Send me one.",
  },

  // ----- Projects -----
  projects: [
    {
      title: "Vibra",
      subtitle: "Music Streaming Web App",
      description:
        "A music streaming app built with Next.js App Router and TypeScript, with a custom audio player, search with category filters and a liked-songs library. The Jamendo API is called through Next.js API routes, so the client ID stays server-side.",
      tech: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS 4",
        "Jamendo API",
        "Context API",
      ],
      image: "vibra",
      demo: "https://music-player-iota-eight-91.vercel.app/",
      github: "https://github.com/AljuSabu/MusicPlayer",
    },
    {
      title: "EcomApp",
      subtitle: "Full Stack E-Commerce Platform",
      description:
        "A MERN e-commerce platform with JWT authentication, role-based access, cart, wishlist and Razorpay checkout. RESTful APIs serve customer and admin workflows, with responsive dashboards for inventory and collection management.",
      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT",
        "Razorpay",
        "Tailwind CSS",
      ],
      image: "ecomapp",
      demo: "https://ecom-app-teal.vercel.app/",
      github: "https://github.com/AljuSabu/EcomApp",
    },
    {
      title: "Lumina Store",
      subtitle: "MERN E-Commerce with Payment Gateway",
      description:
        "A MERN store with a cart and secure Razorpay payments. Backend APIs handle order creation and payment verification, and React Context manages state and cart totals. The frontend runs on Vercel and the backend on Render.",
      tech: [
        "React.js",
        "Express.js",
        "Node.js",
        "Razorpay API",
        "Tailwind CSS",
        "Framer Motion",
      ],
      image: "lumina",
      demo: "https://payment-gateway-pearl.vercel.app/",
      github: "https://github.com/AljuSabu/Payment_Gateway",
    },
    {
      title: "AutoElite",
      subtitle: "Luxury Car Showcase Platform",
      note: "Frontend only",
      description:
        "A responsive car showcase with advanced search, brand filtering and protected routes, plus admin dashboard interfaces built on a scalable component architecture. Framer Motion adds animations and page transitions.",
      tech: [
        "React.js",
        "React Router DOM",
        "Tailwind CSS",
        "Framer Motion",
        "Context API",
      ],
      image: "autoelite",
      demo: "https://al-react-router.netlify.app/",
      github: "https://github.com/AljuSabu/AutoElite",
    },
  ],

  // ----- Education -----
  education: {
    degree: {
      period: "2020 - 2023",
      title: "B.Sc. Computer Science",
      institution: "Sree Sankara Vidyapeetom College, Valayanchirangara",
    },
    certification: {
      title: "React Full Stack Development",
      issuer: "Unique Occassio Tech Private Limited",
      year: "2026",
      topics: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "REST APIs",
        "Authentication",
        "Full Stack Development",
      ],
    },
  },
};
