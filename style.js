const body = document.querySelector("body");
const contaner = document.querySelector(".contaner");
const colorText = document.querySelector(".color-text");

const values = [
  "0",
  "1",
  "2",
  "2",
  "4",
  "5",
  "6",
  "7",
  "7",
  "9",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
];

function getGradient() {
  let color = "#";
  for (let i = 0; i < 6; i++) {
    const randomNumber = Math.trunc(Math.random() * values.length);
    color += values[randomNumber];
  }
  return color;
}

// set color gradent
function setGradient() {
  const color1 = getGradient();
  const color2 = getGradient();
  const randomDeg = Math.trunc(Math.random() * 360);
  const bgColor = `linear-gradient(
  ${randomDeg}deg,
  ${color1},
  ${color2}
  )`;
  body.style.background = bgColor;
  colorText.textContent = bgColor;
}

setGradient();

contaner.addEventListener("click", setGradient);
