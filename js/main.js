import { words } from "./words.js";

const inputEl = document.getElementById("input");
const titleEl = document.querySelector(".title");
const scoreEl = document.querySelector(".score");
const timeEl = document.querySelectorAll(".time span");

let time = 10;
let score = 0;
let randomNum = Math.floor(Math.random() * words.length);

titleEl.textContent = words[randomNum];

inputEl.addEventListener("input", (e) => {
  if (inputEl.value === words[randomNum]) {
    randomNum = Math.floor(Math.random() * words.length);
    titleEl.textContent = words[randomNum];
    inputEl.classList.remove("error");
    inputEl.setAttribute("placeholder", "So'z yozing");
    score++;
    scoreEl.textContent = score;
    time += 10;
    inputEl.value = "";
  } else if (words[randomNum].length === inputEl.value.length) {
    inputEl.classList.add("error");
    inputEl.setAttribute("placeholder", "Notog'ri so'z");
    inputEl.value = "";
  }
});

const timeInterval = setInterval(function () {
  time--;

  timeEl[0].textContent = Math.floor(time / 60)
    .toString()
    .padStart(2, "0");
  timeEl[1].textContent = (time % 60).toString().padStart(2, "0");

  if (time === 0) {
    clearInterval(timeInterval);
    inputEl.disabled = true;
    inputEl.setAttribute("placeholder", "Vaqt tugadi");
  }
}, 1000);
