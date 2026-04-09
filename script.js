const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");

/* ===== SIDEBAR TOGGLE ===== */
function toggleMenu() {
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
}

/* ===== ACCORDION (EXPERIENCE) ===== */
function toggleExp(card) {
  const allCards = document.querySelectorAll(".exp-card");

  // If clicked card already open → close it
  if (card.classList.contains("active")) {
    card.classList.remove("active");
    return;
  }

  // Close all cards
  allCards.forEach(c => c.classList.remove("active"));

  // Open clicked card
  card.classList.add("active");
}

/* ===== CLICK OUTSIDE CLOSE ===== */
overlay.addEventListener("click", () => {
  sidebar.classList.remove("active");
  overlay.classList.remove("active");
});

/* ===== CLICK LINK CLOSE ===== */
document.querySelectorAll(".sidebar a").forEach(link => {
  link.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
  });
});