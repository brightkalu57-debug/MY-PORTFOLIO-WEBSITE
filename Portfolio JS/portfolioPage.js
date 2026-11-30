const WebsiteCategory = [
  "All",
  "API/AI Integrated Websites",
  "E-commerce Websites",
  "Next-js Websites",
  "React Websites",
  "Database Integrated Websites",
];

const websiteProjects = [
  {
    name: "DEV-EVENTS Project",
    image: "images/devevent-project.png",
    href: "https://devevent-project.vercel.app",
    categories: [
      "All",
      "API/AI Integrated Websites",
      "Next-js Websites",
      "Database Integrated Websites",
    ],
  },
  {
    name: "CHATBOT Project",
    image: "images/react-chatbot-project.png",
    href: "https://bright-chat-bot-project.vercel.app",
    categories: ["All", "React Websites"],
  },
  {
    name: "AMAZON-CLONE Project",
    image: "images/amazon-clone.png",
    href: "https://bright-ecommerce-shop.vercel.app",
    categories: ["All", "E-commerce Websites"],
  },
  {
    name: "BRIEFY Project",
    image: "images/briefy-project.png",
    href: "https://briefy-bright.vercel.app",
    categories: ["All", "API/AI Integrated Websites", "Next-js Websites"],
  },
];
const container = document.querySelector(`.js-filter-btn-cont`);
const projectContainer = document.querySelector(`.js-websites-grid`);

function category() {
  let categoryState = "All";
  function categoryButtons() {
    let allCategory = "";
    WebsiteCategory.forEach((cat) => {
      allCategory += `<button class="filter-btn js-filter-btn"  ${
        cat === categoryState
          ? 'style = "background-color: rgb(4, 158, 156)"'
          : ""
      } data-category="${cat}">${cat}</button>`;
    });

    container.innerHTML = allCategory;
  }
  categoryButtons();

  let allProject = "";
  websiteProjects.forEach((proj) => {
    allProject += `<a href=${proj.href}>
        <div class="website-container">
          <div class="image-overlay"></div>
          <img src=${proj.image} />
          <div class="website-discription"><p>${proj.name}</p></div>
        </div>
        </a>`;
  });
  projectContainer.innerHTML = allProject;

  function addBtnEventListeners() {
    const categoryBtn = document.querySelectorAll(`.js-filter-btn`);
    categoryBtn.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        categoryState = e.target.dataset.category;
        categoryButtons();
        addBtnEventListeners();
        let matchingProjectsHtml = "";
        websiteProjects.forEach((proj) => {
          const matchingProjects = proj.categories.find(
            (catg) => e.target.dataset.category === catg,
          );

          console.log(categoryState);
          if (matchingProjects) {
            matchingProjectsHtml += `<a href=${proj.href}>
              <div class="website-container">
                <div class="image-overlay"></div>
                <img src=${proj.image} />
                <div class="website-discription"><p>${proj.name}</p></div>
              </div>
            </a>`;
          }
        });

        projectContainer.innerHTML = matchingProjectsHtml;
      });
    });
  }
  addBtnEventListeners();
}
category();
