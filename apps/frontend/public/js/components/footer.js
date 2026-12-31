const year = document.getElementById("current-year");

export const currentYear = () => {
  if (!year) return;
  const currentYear = new Date().getFullYear();
  year.textContent = String(currentYear);
};
