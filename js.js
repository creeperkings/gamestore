window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.add("show");
    backToTop.style.display = "block";
  } else {
    backToTop.classList.remove("show");
    backToTop.style.display = "none";
  }
});

cartCount.classList.add("bump");
cartBtn.classList.add("flash");
setTimeout(() => {
  cartCount.classList.remove("bump");
  cartBtn.classList.remove("flash");
}, 300);

