export const currentYear = () => {
  const year = document.getElementById("current-year");

  if (!year) return;

  year.textContent = String(new Date().getFullYear());
};
