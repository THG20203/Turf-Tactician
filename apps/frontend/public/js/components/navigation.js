export const navigationScroll = () => {
  const navbar = document.querySelector(".navbar");

  if (!navbar) return;
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("navbar--scrolled", window.scrollY > 50);
  });
};
