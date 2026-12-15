const gemBoxes = document.querySelectorAll(".gem-box");
const statusText = document.getElementById("status-text");

function clearSparkles() {
  for (let i = 0; i < gemBoxes.length; i++) {
    gemBoxes[i].classList.remove("sparkling");
  }
}

function sparkleGem(gem, index) {
  clearSparkles();

  void gem.offsetWidth;

  gem.classList.add("sparkling");

  const gemName = gem.getAttribute("data-name");
  statusText.textContent = gemName + " (" + (index + 1) + " of " + gemBoxes.length + ")";
}

for (let i = 0; i < gemBoxes.length; i++) {
  const currentGem = gemBoxes[i];

  currentGem.addEventListener("click", function () {
    sparkleGem(currentGem, i);
  });
}