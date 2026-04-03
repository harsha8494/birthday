document.addEventListener("DOMContentLoaded", function () {

  let slides = document.querySelectorAll(".slide");
  let slider = document.getElementById("slider");
  let index = 0;

  function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
  }

  function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
  }

  // 👉 CLICK ANYWHERE LOGIC
  slider.addEventListener("click", function(e) {

    let clickX = e.clientX;                 // where user clicked
    let screenWidth = window.innerWidth;    // full screen width

    if (clickX < screenWidth / 2) {
      prevSlide();   // left side
    } else {
      nextSlide();   // right side
    }

  });

});