// Demo WhatsApp number. Replace with the real business number (country code, no +).
const WHATSAPP_NUMBER = "919800000000";

const MENU = {
  drinks: [
    { emoji: "🫖", name: "House Masala Chai", desc: "Our grandmother's recipe with ginger, cardamom and clove.", price: 90, veg: true },
    { emoji: "☕", name: "Filter Coffee", desc: "South Indian decoction with frothy milk, served in a dabarah.", price: 120, veg: true },
    { emoji: "🧊", name: "Cold Brew", desc: "Steeped for 18 hours. Smooth, strong and low acid.", price: 180, veg: true },
    { emoji: "🍵", name: "Matcha Latte", desc: "Ceremonial grade matcha with oat milk.", price: 220, veg: true, vegan: true },
  ],
  bakes: [
    { emoji: "🥐", name: "Almond Croissant", desc: "Flaky butter croissant filled with almond cream.", price: 160, veg: true },
    { emoji: "🍪", name: "Brown Butter Cookie", desc: "Chewy centre, crisp edges, dark chocolate chunks.", price: 110, veg: true },
    { emoji: "🍰", name: "Biscoff Cheesecake", desc: "Baked New York style with a Lotus Biscoff crust.", price: 240, veg: true },
    { emoji: "🧁", name: "Banana Walnut Muffin", desc: "Made with jaggery and whole wheat flour.", price: 120, veg: true, vegan: true },
  ],
  brunch: [
    { emoji: "🥑", name: "Avocado Toast", desc: "Sourdough, smashed avocado, chilli flakes and seeds.", price: 320, veg: true, vegan: true },
    { emoji: "🍳", name: "Akuri on Toast", desc: "Parsi-style spiced scrambled eggs on brioche.", price: 280 },
    { emoji: "🥪", name: "Bombay Masala Sandwich", desc: "Potato, beetroot and green chutney, grilled crisp.", price: 190, veg: true },
    { emoji: "🥞", name: "Buttermilk Pancakes", desc: "Stack of three with maple syrup and berries.", price: 290, veg: true },
  ],
};

function renderMenu(category) {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";
  MENU[category].forEach((item, i) => {
    const card = document.createElement("article");
    card.className = "menu-item";
    card.style.animationDelay = `${i * 60}ms`;

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = item.emoji;

    const title = document.createElement("h3");
    title.textContent = item.name;
    if (item.vegan || item.veg) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = item.vegan ? "Vegan" : "Veg";
      title.appendChild(tag);
    }

    const desc = document.createElement("p");
    desc.textContent = item.desc;

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = `₹${item.price}`;

    card.append(emoji, title, desc, price);
    grid.appendChild(card);
  });
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.tab);
  });
});
renderMenu("drinks");

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  })
);

// Booking form: build a WhatsApp message
const form = document.getElementById("reserve-form");
const errorEl = document.getElementById("form-error");
const dateInput = form.elements.date;
const todayStr = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD in local time
dateInput.min = todayStr;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !data.date || !data.time) {
    errorEl.textContent = "Please add your name, date and time.";
    return;
  }
  if (data.date < todayStr) {
    errorEl.textContent = "Please pick today or a future date.";
    return;
  }
  errorEl.textContent = "";
  const lines = [
    "Hi Chai & Crumbs! I'd like to reserve a table.",
    `Name: ${data.name.trim()}`,
    `Date: ${data.date}`,
    `Time: ${data.time}`,
    `Guests: ${data.guests}`,
  ];
  if (data.note.trim()) lines.push(`Note: ${data.note.trim()}`);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

// Open / closed status (Mumbai time)
function updateOpenStatus() {
  const el = document.getElementById("open-status");
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const close = day === 0 || day === 6 ? 23 * 60 : 22 * 60 + 30;
  const isOpen = mins >= 8 * 60 && mins < close;
  el.textContent = isOpen ? "● Open now" : "● Closed now. We open at 8:00 AM.";
  el.className = `open-status ${isOpen ? "open" : "closed"}`;
}
updateOpenStatus();
setInterval(updateOpenStatus, 60000);

document.getElementById("year").textContent = new Date().getFullYear();
