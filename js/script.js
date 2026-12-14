const header = document.querySelector("header");

if (header) {
  let previousScrollY = window.scrollY;

  window.addEventListener(
    "scroll",
    () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 0) {
        header.classList.remove("header-hidden");
      } else if (currentScrollY > previousScrollY && currentScrollY > header.offsetHeight) {
        header.classList.add("header-hidden");
      } else if (currentScrollY < previousScrollY) {
        header.classList.remove("header-hidden");
      }

      previousScrollY = currentScrollY;
    },
    { passive: true }
  );
}

document.querySelectorAll(".age-carousel").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".age-slide"));
  const previousButton = carousel.querySelector(".carousel-previous");
  const nextButton = carousel.querySelector(".carousel-next");
  const counter = carousel.querySelector(".carousel-counter");
  let currentSlide = 0;

  const showSlide = (index) => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentSlide;
    });
    counter.textContent = `${currentSlide + 1} / ${slides.length}`;
  };

  previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
  nextButton.addEventListener("click", () => showSlide(currentSlide + 1));
});

const backgroundMusic = document.createElement("audio");
backgroundMusic.src = "Media/chess%20(super%20slowed)%20-%20Joyful.mp3";
backgroundMusic.loop = true;
backgroundMusic.autoplay = true;
backgroundMusic.muted = true;
backgroundMusic.preload = "auto";

const musicToggle = document.createElement("button");
musicToggle.className = "music-toggle";
musicToggle.type = "button";

const updateMusicToggle = () => {
  const isPlaying = !backgroundMusic.paused && !backgroundMusic.muted;
  musicToggle.textContent = isPlaying ? "Musik: Nyala" : "Musik: Mati";
  musicToggle.title = isPlaying ? "Matikan musik latar" : "Nyalakan musik latar";
  musicToggle.setAttribute("aria-label", musicToggle.title);
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
};

musicToggle.addEventListener("click", () => {
  if (backgroundMusic.paused) {
    backgroundMusic.muted = false;
    backgroundMusic.play().catch((error) => {
      backgroundMusic.muted = true;
      updateMusicToggle();
      console.error("Musik latar tidak dapat diputar.", error);
    });
    return;
  }

  backgroundMusic.muted = !backgroundMusic.muted;
  updateMusicToggle();
});

backgroundMusic.addEventListener("play", updateMusicToggle);
backgroundMusic.addEventListener("pause", updateMusicToggle);
backgroundMusic.addEventListener("volumechange", updateMusicToggle);
backgroundMusic.addEventListener("error", () => {
  musicToggle.textContent = "Musik: Error";
  musicToggle.title = "File musik latar tidak dapat dimuat";
  musicToggle.setAttribute("aria-label", musicToggle.title);
  musicToggle.disabled = true;
  console.error("File musik latar tidak dapat dimuat:", backgroundMusic.currentSrc);
});

document.body.append(backgroundMusic, musicToggle);
updateMusicToggle();

backgroundMusic.play().catch((error) => {
  if (error.name !== "NotAllowedError") {
    console.error("Musik latar gagal dimulai.", error);
  }
});