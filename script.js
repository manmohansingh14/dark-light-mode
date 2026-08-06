// Wait for the DOM to be fully loaded before running our script
document.addEventListener("DOMContentLoaded", () => {

  // Grab references to the elements we need
  const body = document.body;
  const toggleBtn = document.getElementById("themeToggleBtn");

  // Listen for clicks on the toggle button
  toggleBtn.addEventListener("click", () => {

    // classList.toggle() adds the class if it's missing,
    // and removes it if it's already there.
    // It also returns true/false depending on whether the class
    // is now present, which we use to update the button text.
    const isDarkMode = body.classList.toggle("dark-mode");

    // Update the button label based on the current mode
    if (isDarkMode) {
      // We just switched TO dark mode, so offer a way back to light mode
      toggleBtn.textContent = "☀️ Light Mode";
    } else {
      // We just switched TO light mode, so offer a way to dark mode
      toggleBtn.textContent = "🌙 Dark Mode";
    }
  });

});
