const height = document.getElementById("height");
const width = document.getElementById("width");
const result = document.querySelector(".result");
const score = document.getElementById("score");
const button = document.getElementById("button");

button.addEventListener("click", function () {
  let newHeight = parseFloat(height.value);
  let newWidth = parseFloat(width.value);

  let sqrHeight = (newHeight / 100) ** 2;
  let bmi = newWidth / sqrHeight;
  score.textContent = bmi.toFixed(2);
  result.style.display = "block";

  if (score.textContent < 18.6) {
    score.style.background = "#f39c12";
  } else if (score.textContent < 24.9) {
    score.style.background = "#27ae60";
  } else {
    score.style.background = "#e74c3c";
  }
});

const form = document.querySelector(".form");
form.addEventListener("submit", function (e) {
  e.preventDefault();
});
