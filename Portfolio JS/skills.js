const skills = [
  {
    image: "/images/nextjs-icon.png",
    title: "Next.js",
    description: `Architecting fast, full-stack Next.js applications with seamless API
            integrations, database management, and server-side rendering.`,
  },
  {
    image: "/images/react-icon.png",
    title: "React",
    description: `Engineering maintainable React applications with custom hooks,
            global state management, and real-time data synchronization.`,
  },
  {
    image: "/images/JS-icon.png",
    title: "JavaScript",
    description: `Writing clean, asynchronous ES6+ JavaScript to power interactive web
            features, DOM manipulation, and scalable client-side logic.`,
  },
  {
    image: "/images/TS-icon.png",
    title: "TypeScript",
    description: `Building type-safe, bug-resistant codebases with strict interfaces,
            reusable generics, and predictable data contracts across the stack.`,
  },
  {
    image: "/images/HTML-Icon.png",
    title: "HTML",
    description: `Structuring semantic, accessible, and SEO-friendly web layouts that
            follow modern web standards across all browsers.`,
  },
  {
    image: "/images/CSS-icon.png",
    title: "CSS",
    description: `Crafting responsive, pixel-accurate layouts with Flexbox, Grid, and
            smooth animations for seamless cross-device experiences.`,
  },
  {
    image: "/images/TailwindCSS-icon.png",
    title: "Tailwind CSS",
    description: `Rapidly styling modern, mobile-first interfaces using utility-first
            workflows, custom design tokens, and maintainable component
            patterns.`,
  },
  {
    image: "/images/api-icon.png",
    title: "API &amp; REST API Integration",
    description: `Connecting frontends to RESTful and third-party APIs with secure
            authentication, efficient data fetching, and resilient error
            handling.`,
  },
  {
    image: "/images/AI-integration-icon.png",
    title: "AI Model Integration",
    description: `Embedding LLM APIs, streaming responses, and intelligent workflows
            into web applications to deliver smart, automated user experiences.`,
  },
  {
    image: "images/database-icon.png",
    title: "Database Integration",
    description: `Designing structured schemas, optimizing queries, and
            reliable SQL and NoSQL databases for scalable full-stack
            applications.`,
  },
  {
    image: "/images/ecommmerce-icon.png",
    title: "E-Commerce Development",
    description: `Building high-converting online stores complete with dynamic product
            catalogs, cart state, payment gateways, and order management.`,
  }
];
let skillsHtml = "";
function generateSkillsHtml() {
    const grid = document.querySelector(".js-Grid")
    skills.forEach((skill)=>{
        skillsHtml +=
        `<div class="grid-col">
          <img src=${skill.image} />
          <h2>${skill.title}</h2>
          <p>
            ${skill.description}
          </p>
        </div>`;
    })
    grid.innerHTML = skillsHtml

}
generateSkillsHtml();