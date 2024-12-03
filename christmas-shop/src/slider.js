const btnLeft = document.querySelector(".arrow-left");
const btnRight = document.querySelector(".arrow-right");
const sliderLine = document.querySelector(".slider-line");
const sliderContainer = document.querySelector(".slider__container");
const sliderWrapper = document.querySelector(".slider-wrapper")

let offset = 0;
let currentOffset;
let hiddenArea;

const calcCurrentOffset = () => {
  let screenWidth = sliderWrapper.clientWidth

  let visibleArea = sliderContainer.clientWidth;


  let gap = screenWidth - visibleArea;
  console.log({gap, visibleArea});
  let sliderLineWidth = sliderLine.clientWidth + gap;
  hiddenArea = sliderLineWidth - visibleArea;
  currentOffset =
  screenWidth > 767 ? Math.ceil(hiddenArea / 3) : Math.ceil(hiddenArea / 6);
  console.log({hiddenArea, sliderLineWidth ,currentOffset});
};

const rightClick = () => {
  btnLeft.classList.add("active", "active-arrow-left");

  offset += currentOffset;
  if (offset >= hiddenArea) {
    offset = hiddenArea;
    btnRight.classList.add("no-active-btn-slider", "no-active-arrow-right");

  }
  sliderLine.style.left = `${-offset}px`;
};

const leftClick = () => {
  btnRight.classList.remove("no-active-btn-slider", "no-active-arrow-right");
  offset -= currentOffset;
  if (offset < 0) {
    offset = 0;
    btnLeft.classList.remove("active", "active-arrow-left");
  }

  sliderLine.style.left = `${-offset}px`;
};


window.addEventListener("resize", () => {
  offset = 0;
  sliderLine.style.left = `${-offset}px`
  btnLeft.classList.remove("active", "active-arrow-left");
  btnRight.classList.remove("no-active-btn-slider", "no-active-arrow-right");
  calcCurrentOffset();
});

calcCurrentOffset();

btnRight.addEventListener("click", rightClick);
btnLeft.addEventListener("click", leftClick);