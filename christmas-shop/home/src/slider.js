const btnLeft = document.querySelector(".arrow-left");
const btnRight = document.querySelector(".arrow-right");
const sliderLine = document.querySelector(".slider-line");
const sliderContainer = document.querySelector(".slider__container");
let offset = 0;

function calcCurrentOffset() {
  let screenWidth = screen.width;
  let visibleArea = sliderContainer.clientWidth;
  let sliderLineWidth = sliderLine.clientWidth;
  let hiddenArea = sliderLineWidth - visibleArea;
  let currentOffset = screenWidth > 767 ? hiddenArea / 3 : hiddenArea / 6;
  return { currentOffset, hiddenArea };
}

function updatePositionSlider() {
  return (sliderLine.style.left = `${-offset}px`);
}

function moveSlider() {
  btnRight.removeEventListener("click", rightClick);
  btnLeft.removeEventListener("click", leftClick);
  const { currentOffset, hiddenArea } = calcCurrentOffset();

  function rightClick() {

    btnLeft.classList.add("active", "active-arrow-left");

    offset = offset + currentOffset;
    if (offset >= hiddenArea) {
      offset = hiddenArea;
      btnRight.removeEventListener("click", () => {})
      btnRight.classList.add("no-active", "no-active-arrow-right");
    }
    updatePositionSlider();
  }

  function leftClick() {
    btnRight.classList.remove("no-active", "no-active-arrow-right")
    offset = offset - currentOffset;
    if (offset < 0) {
      offset = 0;
      btnLeft.removeEventListener("click", () => {});
      btnLeft.classList.remove("active", "active-arrow-left");
    }
    updatePositionSlider();
  }
  btnRight.addEventListener("click", rightClick);
  btnLeft.addEventListener("click", leftClick);
}

moveSlider();

window.addEventListener("resize", moveSlider);
