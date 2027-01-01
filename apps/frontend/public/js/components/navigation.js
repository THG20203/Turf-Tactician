export const navigationScroll = () => {
  const navbar = document.getElementById("navbar");

  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle(".navbar--scrolled", window.scrollY > 50);
  });
};
