const btnLeft = document.querySelector(".arrow-left");
const btnRight = document.querySelector(".arrow-right");
const sliderLine = document.querySelector(".slider-line");
const sliderContainer = document.querySelector(".slider__container");
let offset = 0;
let currentOffset = 0;
let hiddenArea = 0;

function calcCurrentOffset() {
  let screenWidth = screen.width;
  let visibleArea = sliderContainer.clientWidth;

  let sliderLineWidth = sliderLine.clientWidth;
  hiddenArea = sliderLineWidth - visibleArea;

  currentOffset = screenWidth > 767 ? hiddenArea / 3 : hiddenArea / 6;
  console.log({ hiddenArea, currentOffset, offset });
  return { currentOffset, hiddenArea };
}

function updatePositionSlider() {
  const roundedOffset = parseFloat(offset.toFixed(2));
  return (sliderLine.style.left = `${-roundedOffset}px`);
}

function updateButtonStates() {
  if (offset >= hiddenArea) {
    btnRight.classList.add("no-active");
  } else {
    btnRight.classList.remove("no-active");
  }

  if (offset <= 0) {
    btnLeft.classList.remove("active");
  } else {
    btnLeft.classList.add("active");
  }
}

function resetSlider() {
  offset = 0;
  updateButtonStates();
  updatePositionSlider();
}

function moveSlider() {
  const { currentOffset, hiddenArea } = calcCurrentOffset();

  function rightClick() {
    btnLeft.classList.add("active", "active-arrow-left");

    offset += currentOffset;
    if (offset >= hiddenArea) {
      offset = hiddenArea;
      // console.log({ offset ,hiddenArea})
      btnRight.classList.add("no-active", "no-active-arrow-right");
    }
    // console.log({ offset ,hiddenArea})
    updateButtonStates();
    updatePositionSlider();
  }

  function leftClick() {
    btnRight.classList.remove("no-active", "no-active-arrow-right");
    offset -= currentOffset;
    if (offset < 0) {
      offset = 0;
      btnLeft.classList.remove("active", "active-arrow-left");
    }

    updateButtonStates();
    updatePositionSlider();
  }
  btnRight.addEventListener("click", rightClick);
  btnLeft.addEventListener("click", leftClick);
}

moveSlider();
window.addEventListener("resize", () => {
  resetSlider();
  moveSlider();
});
