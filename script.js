const celebrateBtn = document.querySelector("#celebrateBtn");
const message = document.querySelector("#message");

const wishes = [
  "Paix, unité et progrès pour le Burkina Faso ! 🇧🇫",
  "La jeunesse burkinabè porte l’avenir : croyons en nos capacités !",
  "Ensemble, bâtissons un Faso plus fort et plus solidaire !",
  "Bonne fête nationale ! Que l’ambition et l’espoir nous guident."
];

celebrateBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * wishes.length);
  message.textContent = wishes[randomIndex];
  celebrateBtn.textContent = "Encore un message 🇧🇫";
});
