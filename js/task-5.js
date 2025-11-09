const refs = {
  changeColorBtn: document.querySelector('button[type="button"]'),
  colorSpan: document.querySelector(".color"),
};

function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

refs.changeColorBtn.addEventListener("click", () => {
  const newColor = getRandomHexColor();
  document.body.style.backgroundColor = newColor;

  refs.colorSpan.textContent = newColor;
});
