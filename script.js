const modeToogleBall = document.querySelector(".mode-toogle-ball");
const contentCards = document.querySelectorAll(".content-card");
const miniContentCards = document.querySelectorAll(".mini-content-card");


function showNotification(mode) {
  const notification = document.createElement("div");
  notification.textContent = `You are on ${mode}`;
  notification.style.position = "fixed";
  notification.style.bottom = "20px";
  notification.style.right = "20px";
  notification.style.backgroundColor = "#333";
  notification.style.color = "#fff";
  notification.style.padding = "10px 15px";
  notification.style.borderRadius = "5px";
  notification.style.fontSize = "14px";
  notification.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";
  notification.style.zIndex = "9999";
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 5500);
}

function toogle() {
  const isDark = modeToogleBall.style.marginLeft !== "0px";

  if (isDark) {
    // Switch to dark mode
    modeToogleBall.parentElement.previousElementSibling.textContent = "Light mode";
    modeToogleBall.style.marginLeft = "0px";
    modeToogleBall.classList.add("darkMode-toogleBall-gradient");
    modeToogleBall.parentElement.classList.add("darkMode-toogler-gradient");
    document.body.classList.add("darkMode");

    contentCards.forEach((card) => {
 card.classList.remove("content-card");
      card.classList.add("Drk-mode-content-card");
    });

    miniContentCards.forEach((card) => {
      card.classList.remove("mini-content-card");
      card.classList.add("Drk-mode-mini-content-card");
    });

    localStorage.setItem("theme", "dark");
    showNotification("Dark Mode");
  } else {
    // Switch to light mode
    modeToogleBall.parentElement.previousElementSibling.textContent = "Dark mode";
    modeToogleBall.style.marginLeft = "20px";
    modeToogleBall.classList.remove("darkMode-toogleBall-gradient");
    modeToogleBall.parentElement.classList.remove("darkMode-toogler-gradient");
    document.body.classList.remove("darkMode");

    contentCards.forEach((card) => {
      card.classList.add("content-card");
      card.classList.remove("Drk-mode-content-card");
    });

    miniContentCards.forEach((card) => {
      card.classList.add("mini-content-card");
      card.classList.remove("Drk-mode-mini-content-card");
    });

    localStorage.setItem("theme", "light");
    showNotification("Light Mode");
  }
}


window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    modeToogleBall.style.marginLeft = "0px";
    modeToogleBall.classList.add("darkMode-toogleBall-gradient");
    modeToogleBall.parentElement.classList.add("darkMode-toogler-gradient");
    document.body.classList.add("darkMode");

    contentCards.forEach((card) => {
      card.classList.remove("content-card");
      card.classList.add("Drk-mode-content-card");
    });

    miniContentCards.forEach((card) => {
      card.classList.remove("mini-content-card");
      card.classList.add("Drk-mode-mini-content-card");
    });
  } else {
    modeToogleBall.style.marginLeft = "20px";
  }
});


modeToogleBall.addEventListener("click", toogle)

