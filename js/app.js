
function showMessage(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);

  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function scrollToGames() {
  document.getElementById("games").scrollIntoView({
    behavior: "smooth"
  });
}
