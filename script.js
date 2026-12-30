const flipSound = new Audio("assets/flip.mp3");
const bgm = new Audio("assets/bgm.mp3");
bgm.loop = true;
bgm.volume = 0.35;
let bgmStarted = false;

const cardsData = [
  { id: 0, label: "I",   lore: "People always panic when they lose balance on the mountain, but they know they will fall. Once you just accept the fall, you would find it quite endearing, n'est-ce pas?" },
  { id: 1, label: "II",  lore: "Enjoy the view while it lasts. The weather shifts fast up here" },
  { id: 2, label: "III", lore: "I swear  he's either secretly trying to recruit us into a cult or he's just a rich nepobaby who forgot how normal college students take a break." },
  { id: 3, label: "IV",  lore: "Did you notice he didn't even look at the rest of us when he handed out those hot drinks? Keep your eyes open... guys who major psychology know how to make You see whatever they want." },
  { id: 4, label: "V",   lore: "...I don't think I should wake up today..." },
  { id: 5, label: "VI",  lore: "You spend way too much energy worrying about keeping up everyone else. Tomorrow, just stick close to me. I'll make sure nothing gets in m--- your way." },
  { id: 6, label: "VII", lore: "Oh my god... look at the tension between them. He's smiling at them like that because they're both geniuses on the same wavelength. I'm literally third-wheeling my own bestfriend and my crush!" },
  { id: 7, label: "VIII", lore: "His pulse is too slow, he's insane." },
  { id: 8, label: "IX", lore: "One word to them about what you just found, and you'll end up buried in the snow next to our funny friend." },
];

const focusBackdrop = document.getElementById("focus-backdrop");
const focusCard = document.getElementById("focus-card");
const focusNum = document.getElementById("focus-num");
const focusLore = document.getElementById("focus-lore");

const SECRET_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 8];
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
        <img src="assets/card.jpg" alt="Card cover" />
      </div>
      <div class="card-face card-back">
        <p class="card-lore">${lore}</p>
      </div>
    </div>
  `;

  card.addEventListener("click", () => {
  
if (!bgmStarted){
    bgm.play().catch(() => {});
    bgmStarted = true;
}
flipSound.currentTime = 0;
flipSound.play().catch(() => {});

focusNum.textContent = label;
focusLore.textContent = lore;
focusCard.classList.remove("flipped");
focusBackdrop.classList.add("show");
setTimeout(() => focusCard.classList.add("flipped"), 120);

    flipHistory.push(id);
    if (flipHistory.length > SECRET_ORDER.length) flipHistory.shift();

    const matched = flipHistory.length === SECRET_ORDER.length && flipHistory.every((val, idx) => val === SECRET_ORDER[idx]);
    if (matched) {
      setTimeout(() => {
        focusBackdrop.classList.remove("show");
        overlay.classList.add("show");
      }, 900);
    }

  
    });

  grid.appendChild(card);
  });
closeBtn.addEventListener("click", ()=>{
    overlay.classList.remove("show");
    flipHistory = [];
    document.querySelectorAll(".card").forEach(c => c.classList.remove("flipped"));

});

focusBackdrop.addEventListener("click", (e) => {
  if(e.target === focusBackdrop){
    focusCard.classList.remove("flipped");
    setTimeout(() => focusBackdrop.classList.remove("show"), 200);
  }
});