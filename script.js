// VIDEO EVENTS
const video = document.getElementById("myVideo");
const statusText = document.getElementById("status");
const volumeText = document.getElementById("volume");
const logBox = document.getElementById("log");

function logEvent(message) {
  const p = document.createElement("p");
  p.textContent = message;
  logBox.appendChild(p);
  logBox.scrollTop = logBox.scrollHeight;
}

if (video) {
  video.addEventListener("play", () => {
    statusText.textContent = "Playing";
    logEvent("PLAY event fired");
  });

  video.addEventListener("pause", () => {
    statusText.textContent = "Paused";
    logEvent("PAUSE event fired");
  });

  video.addEventListener("ended", () => {
    statusText.textContent = "Ended";
    logEvent("ENDED event fired");
  });

  video.addEventListener("volumechange", () => {
    const volume = Math.round(video.volume * 100);
    volumeText.textContent = volume + "%";
    logEvent("VOLUME CHANGE event fired: " + volume + "%");
  });
}

// SCROLL PARALLAX
window.addEventListener("scroll", function () {
  const hero = document.querySelector(".hero");
  hero.style.backgroundPositionY = window.scrollY * 0.5 + "px";
});

// SIDEBAR
const sidebar = document.getElementById("sidebar");
const hamburger = document.querySelector(".hamburger");

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

document.addEventListener("click", function(e){
  if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
    sidebar.classList.remove("active");
  }
});

// KEYBOARD EVENTS
document.addEventListener("keydown", function(e){
  if (e.key === "Escape") sidebar.classList.remove("active");
});

const sections = document.querySelectorAll("section");
let index = 0;

document.addEventListener("keydown", function(e){
  if (e.key === "ArrowDown") {
    index = Math.min(index + 1, sections.length - 1);
    sections[index].scrollIntoView({behavior:"smooth"});
  }
  if (e.key === "ArrowUp") {
    index = Math.max(index - 1, 0);
    sections[index].scrollIntoView({behavior:"smooth"});
  }
});

// INTERSECTION OBSERVER
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      if (entry.target.id === "video") video.play();
    } else {
      if (entry.target.id === "video") video.pause();
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".hidden").forEach(section => {
  observer.observe(section);
});

// DOUBLE CLICK DARK MODE
document.addEventListener("dblclick", function(){
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});
