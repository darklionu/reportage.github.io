const pages = Array.from(document.querySelectorAll(".page"));
const previousButton = document.querySelector(".nav-previous");
const nextButton = document.querySelector(".nav-next");
const currentPageLabel = document.querySelector(".current-page");
const progressFill = document.querySelector(".progress-fill");
const book = document.querySelector(".book");

let currentPage = 0;
let isTurning = false;
let touchStartX = null;

function updateControls() {
  previousButton.disabled = currentPage === 0;
  nextButton.disabled = currentPage === pages.length - 1;
  currentPageLabel.textContent = String(currentPage + 1).padStart(2, "0");
  progressFill.style.width = `${((currentPage + 1) / pages.length) * 100}%`;
  book.setAttribute("aria-label", `Page ${currentPage + 1} sur ${pages.length}`);
}

function turnPage(direction) {
  const nextIndex = currentPage + direction;
  if (isTurning || nextIndex < 0 || nextIndex >= pages.length) return;

  const outgoingPage = pages[currentPage];
  const incomingPage = pages[nextIndex];
  const animationClass = direction > 0 ? "turn-forward" : "turn-backward";
  isTurning = true;
  incomingPage.classList.add("is-active");
  outgoingPage.classList.remove("is-active");
  outgoingPage.classList.add(animationClass);
  currentPage = nextIndex;
  updateControls();

  const finishTurn = () => {
    outgoingPage.classList.remove(animationClass);
    outgoingPage.removeEventListener("animationend", finishTurn);
    isTurning = false;
  };

  outgoingPage.addEventListener("animationend", finishTurn);
}

previousButton.addEventListener("click", () => turnPage(-1));
nextButton.addEventListener("click", () => turnPage(1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    turnPage(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    turnPage(-1);
  }
});

book.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

book.addEventListener("touchend", (event) => {
  if (touchStartX === null) return;
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 45) turnPage(distance < 0 ? 1 : -1);
  touchStartX = null;
}, { passive: true });

updateControls();
