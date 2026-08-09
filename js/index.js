const buildBtn = document.getElementById("build-btn");
const startBtn = document.getElementById("start-btn");

function goToBuilder () {
  window.location.href="builder.html";
}
  buildBtn.addEventListener("click", goToBuilder);
  startBtn.addEventListener("click", goToBuilder);
