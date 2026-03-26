document.addEventListener("click", e => {
  if (e.target.closest(".muni-card")) {
    e.target.closest(".muni-card").classList.toggle("active");
  }
});
