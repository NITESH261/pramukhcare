const slides = [...document.querySelectorAll(".hero-slide")];
const thumbs = [...document.querySelectorAll(".thumb")];
const currentLabel = document.getElementById("slide-current");
const title = document.getElementById("slide-title");
const kicker = document.getElementById("slide-kicker");
const copy = document.getElementById("slide-copy");
const cta = document.getElementById("slide-cta");
const heroVisual = document.getElementById("hero-main-visual");
const heroVisuals = [
  { src: "assets/doctor-portrait-real.webp", alt: "Dr. Pukhraj B. Sharma, Pramukh Care" },
  { src: "assets/hero-doctor-treatment.png", alt: "Illustrative scene of a clinician demonstrating a handheld Terahertz wellness device" },
  { src: "assets/hero-doctor-equipment.png", alt: "Illustrative display of wellness equipment available at Pramukh Care" }
];
const ctaLabels = ["Book Consultation", "Explore Services", "Contact Pramukh Care"];
const ctaLinks = ["#contact", "#services", "#contact"];
let activeIndex = 0;
let autoplay;

function showSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("is-active", i === activeIndex));
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("is-active", i === activeIndex);
    thumb.setAttribute("aria-pressed", String(i === activeIndex));
  });

  const slide = slides[activeIndex];
  heroVisual.classList.add("is-changing");
  window.setTimeout(() => {
    heroVisual.src = heroVisuals[activeIndex].src;
    heroVisual.alt = heroVisuals[activeIndex].alt;
    heroVisual.classList.remove("is-changing");
  }, 180);
  kicker.textContent = slide.dataset.kicker;
  title.innerHTML = slide.dataset.title;
  copy.textContent = slide.dataset.copy;
  cta.textContent = ctaLabels[activeIndex] + " ↗";
  cta.href = ctaLinks[activeIndex];
  currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
}

function restartAutoplay() {
  window.clearInterval(autoplay);
  autoplay = window.setInterval(() => showSlide(activeIndex + 1), 6000);
}

thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => {
  showSlide(index);
  restartAutoplay();
}));
document.getElementById("prev-slide").addEventListener("click", () => {
  showSlide(activeIndex - 1);
  restartAutoplay();
});
document.getElementById("next-slide").addEventListener("click", () => {
  showSlide(activeIndex + 1);
  restartAutoplay();
});

const menuButton = document.querySelector(".mobile-menu");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(opened));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
}));

showSlide(0);
restartAutoplay();


// Footer year and enquiry form
document.getElementById("year").textContent = new Date().getFullYear();
const enquiryForm = document.getElementById("enquiry-form");
enquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  // Replace this address with Pramukh Care's verified enquiry email before launch.
  const enquiryEmail = "YOUR-EMAIL@example.com";
  const data = new FormData(enquiryForm);
  const subject = encodeURIComponent("Pramukh Care website enquiry: " + data.get("topic"));
  const body = encodeURIComponent(
    "Name: " + data.get("name") + "\nEmail: " + data.get("email") +
    "\nInterested in: " + data.get("topic") + "\n\nMessage:\n" + data.get("message")
  );
  window.location.href = "mailto:" + enquiryEmail + "?subject=" + subject + "&body=" + body;
});
