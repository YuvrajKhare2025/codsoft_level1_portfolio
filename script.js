// Typing effect
const text = "Web Developer | JavaScript Learner | Building Cool Stuff";
let i = 0;
(function type(){
  document.querySelector(".typing").textContent = text.slice(0, i++);
  if (i <= text.length) setTimeout(type, 70);
})();

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");
const onScroll = () => {
  reveals.forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 120) {
      el.classList.add("active");
    }
  });
};
window.addEventListener("scroll", onScroll);
onScroll();

// Smooth scroll
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Fake contact submit
function sendMessage(e) {
  e.preventDefault();
  document.getElementById("msg").textContent = "Message sent! Thanks for reaching out 🚀";
}

// Certificate lightbox
function openCert(src) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lightbox-img").src = src;
  lb.style.display = "flex";
}
function closeCert() {
  document.getElementById("lightbox").style.display = "none";
}
