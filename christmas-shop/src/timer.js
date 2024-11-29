const days = document.querySelector(".days");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");

const currentYear = new Date().getFullYear();

function countdownTimer() {
  const currentDateUtc = new Date().getTime();
  const newYearDate = Date.parse(`${currentYear + 1}-01-01T00:00:00Z`);
  const countGap = newYearDate - currentDateUtc;

  let day = Math.floor((countGap / (1000 * 3600)) / 24);
  let hour = Math.floor((countGap / (1000 * 3600)) % 24);
  let min = Math.floor((countGap / (1000 * 60)) % 60);
  let sec = Math.floor((countGap / 1000) % 60);

  days.innerHTML = day;
  hours.innerHTML = hour;
  minutes.innerHTML = min;
  seconds.innerHTML = sec;
}
countdownTimer();
setInterval(countdownTimer, 1000);
