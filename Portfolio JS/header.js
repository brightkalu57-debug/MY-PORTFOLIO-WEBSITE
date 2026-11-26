const headerLinks = [
  { name: "Home", link: "/homepage.html" },
  { name: "Skills", link: "/services.html" },
  { name: "About me", link: "/about-me.html" },
  { name: "Portfolio", link: "/portfolio.html" },
  { name: "Contact Me", link: "/contact-me.html" },
];
const linkContainer = document.querySelector(`.js-middle-side-Header`);

let allLinks = "";
function Links() {
  headerLinks.forEach((Link) => {
    const pathIsActive = window.location.pathname === Link.link
    allLinks += `<li class="homelink js-homelink" ><a href=${Link.link} ${
    pathIsActive ? 'style = "color: rgb(4, 158, 156)"; "font-weight: bold"' : ""
    }>${Link.name}</a></li>`;
  });
  linkContainer.innerHTML = allLinks;
}
Links();
