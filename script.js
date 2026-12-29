const cardsData = [
    {id: 0, label: "I", lore: }
    {id: 1, label: "II", lore:}
    {id: 2, label: "III", lore:}
    {id: 3, label: "IV", lore:}
    {id: 4, label: "V", lore:}
    {id: 5, label: "VI", lore:}
    {id: 6, label: "VII", lore:}
]

const SECRET_ORDER = [];
let flipHistory = [];

const grid = document.getElementById("card-grid");
const overlay = document.getElementById("secret-overlay");
const closeBtn = document.getElementById("secret-close");

cardsData.forEach(({ id, label, lore  }) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
       <div class="card-inner">
      <div class="card-face card-front">
        <span class="card-num">${label}</span>
        <img src="assets/card-front.png" alt="Card cover" />
      </div>
      <div class="card-face card-back">
        <p class="card-lore">${lore}</p>
      </div>
    </div>
  `;

  card.addEventListener("click", () => {
    const isNowFlipped = card.classList.toggle("flipped");
    if (!isNowFlipped) return;

    flipHistory.push(id);
    if (flipHistory.length > SECRET_ORDER.length) flipHistory.shift();

    const matched = flipHistory.length === SECRET_ORDER.length && flipHistory.every((Val, idx) => val === SECRET_ORDER[idx]);

    if (matched){
        setTimeout(() => overlay.classList.add("show"), 650);
    }
  });

  grid.appendChild(card);
});
closeBtn.addEventListener("click" ()=>{
    overlay.classList.remove("show");
    flipHistory = [];
    document.querySelectorAll(".card").forEach(c => c.classList.remove("flipped"));

});