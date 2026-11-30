const headerLinks = [
  { name: "Home", link: "/index.html" },
  { name: "Skills", link: "/services.html" },
  { name: "About me", link: "/about-me.html" },
  { name: "Portfolio", link: "/portfolio.html" },
  { name: "Contact Me", link: "/contact-me.html" },
];
const linkContainer = document.querySelector(`.js-middle-side-Header`);

let allLinks = "";
function Links() {
  headerLinks.forEach((Link) => {
    const pathIsActive = window.location.pathname === Link.link;
    allLinks += `<li class="homelink js-homelink" ><a href=${Link.link} ${
      pathIsActive
        ? 'style = "color: rgb(4, 158, 156)"; "font-weight: bold"'
        : ""
    }>${Link.name}</a></li>`;
  });
  linkContainer.innerHTML = allLinks;
}
Links();
function sideBar() {
  let sidebar = "hidden";
  const harmburger = document.querySelector(".js-harmburger-icon");
  const sideBar = document.querySelector(".js-sidebar");
  const body = document.body;
  
  harmburger.addEventListener("click", (e) => {
    e.stopPropagation();
    if (sidebar === "hidden") {
      sideBar.style.display = "flex";
      sidebar = "visible";
    }
  });
  sideBar.addEventListener("click", (e)=>{
    e.stopPropagation();
  })

  body.addEventListener("click", (e) => {
    if (sidebar === "visible"){
      sideBar.style.display = "none";
      sidebar = "hidden";
    }
  });
}
sideBar();
