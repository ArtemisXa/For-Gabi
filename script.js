const envelopeBtn = document.getElementById("envelope-btn");
const messageCard = document.getElementById("message-card");
const envelopeTop = document.querySelector(".envelope-top");

let opened = false;

envelopeBtn.addEventListener("click", () => {
  if (!opened) {
    envelopeTop.style.transform = "rotateX(-140deg)";
    messageCard.classList.remove("hidden");
    opened = true;
  } else {
    // Si quieres que se pueda cerrar de nuevo:
    envelopeTop.style.transform = "rotateX(0deg)";
    messageCard.classList.add("hidden");
    opened = false;
  }
});