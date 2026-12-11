const letterDialog = document.querySelector("#letter-dialog");
const openLetterButton = document.querySelector("#open-letter");
const wishButton = document.querySelector("#wish-button");
const wishResponse = document.querySelector("#wish-response");
const confettiLayer = document.querySelector("#confetti-layer");
let confettiTimeout;
const memoriesTrack = document.querySelector("#memories-track");
const memoryCards = [...memoriesTrack.querySelectorAll(".memory-card")];
const carouselDots = [...document.querySelectorAll(".carousel-dots button")];
const previousPhotoButton = document.querySelector(".carousel-arrow--previous");
const nextPhotoButton = document.querySelector(".carousel-arrow--next");

openLetterButton.addEventListener("click", () => {
  letterDialog.showModal();
});

memoriesTrack.querySelectorAll(".memory-photo img").forEach((image) => {
  image.addEventListener("error", () => {
    image.hidden = true;
  });
});

function updateCarouselControls() {
  const trackCenter = memoriesTrack.getBoundingClientRect().left + memoriesTrack.clientWidth / 2;
  const activeIndex = memoryCards.reduce((closestIndex, card, index) => {
    const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2;
    const closestCenter = memoryCards[closestIndex].getBoundingClientRect().left + memoryCards[closestIndex].offsetWidth / 2;
    return Math.abs(cardCenter - trackCenter) < Math.abs(closestCenter - trackCenter) ? index : closestIndex;
  }, 0);

  carouselDots.forEach((dot, index) => {
    if (index === activeIndex) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });

  previousPhotoButton.disabled = activeIndex === 0;
  nextPhotoButton.disabled = activeIndex === memoryCards.length - 1;
  return activeIndex;
}

function showPhoto(index) {
  const card = memoryCards[index];
  const trackCenter = memoriesTrack.getBoundingClientRect().left + memoriesTrack.clientWidth / 2;
  const cardCenter = card.getBoundingClientRect().left + card.offsetWidth / 2;
  memoriesTrack.scrollBy({ left: cardCenter - trackCenter, behavior: "smooth" });
}

previousPhotoButton.addEventListener("click", () => {
  showPhoto(Math.max(0, updateCarouselControls() - 1));
});

nextPhotoButton.addEventListener("click", () => {
  showPhoto(Math.min(memoryCards.length - 1, updateCarouselControls() + 1));
});

carouselDots.forEach((dot, index) => {
  dot.addEventListener("click", () => showPhoto(index));
});

memoriesTrack.addEventListener("scroll", updateCarouselControls, { passive: true });
memoriesTrack.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = Math.max(0, Math.min(memoryCards.length - 1, updateCarouselControls() + direction));
    showPhoto(nextIndex);
  }
});
window.addEventListener("resize", updateCarouselControls);
updateCarouselControls();

letterDialog.addEventListener("click", (event) => {
  if (event.target === letterDialog) {
    letterDialog.close();
  }
});

wishButton.addEventListener("click", () => {
  wishResponse.textContent = "A little sparkle, just for you. Happy birthday! ♡";
  sendConfetti();
});

function sendConfetti() {
  const colors = ["#d98ba5", "#e7b5c3", "#d9c8e8", "#f3c98f", "#f4a8a2", "#b8c2a0"];
  const fragment = document.createDocumentFragment();

  for (let index = 0; index < 56; index += 1) {
    const piece = document.createElement("span");
    const hue = colors[index % colors.length];
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = hue;
    piece.style.setProperty("--fall-time", `${2.2 + Math.random() * 2.1}s`);
    piece.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    piece.style.setProperty("--spin", `${Math.random() * 720 - 360}deg`);
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    fragment.appendChild(piece);
  }

  window.clearTimeout(confettiTimeout);
  confettiLayer.replaceChildren(fragment);
  confettiTimeout = window.setTimeout(() => {
    confettiLayer.replaceChildren();
    confettiTimeout = undefined;
  }, 5000);
}
