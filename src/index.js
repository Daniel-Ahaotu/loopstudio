// ----------- Navigation toggle functionality ----------- //
let navToggle = document.querySelector(".navToggle");
let menu = document.querySelector(".menu");
let navigationMain = document.querySelector(".navigation-main");
let logo = document.querySelector(".logo");

navToggle.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navigationMain.classList.toggle("active");
})