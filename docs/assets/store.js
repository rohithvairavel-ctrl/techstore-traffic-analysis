const catalog = new Map([
  ["headphones", { name: "Studio One Headphones", price: 129, details: "Wireless over-ear headphones with active noise cancellation, cushioned earcups and up to 36 hours of playback." }],
  ["keyboard", { name: "Form 75 Keyboard", price: 89, details: "A compact mechanical keyboard with tactile switches, a metal top plate and USB-C connectivity." }],
  ["speaker", { name: "Field Mini Speaker", price: 59, details: "A fabric-wrapped Bluetooth speaker with an IP67 rating and up to 12 hours of playback." }]
]);

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const cart = new Map();

try {
  for (const [id, quantity] of JSON.parse(localStorage.getItem("techstore-bag") || "[]")) {
    if (catalog.has(id) && Number.isSafeInteger(quantity) && quantity > 0) cart.set(id, quantity);
  }
} catch {
  // The bag remains usable in memory if storage is unavailable.
}

const bag = document.querySelector("#bag");
const details = document.querySelector("#details");
const count = document.querySelector("#bag-count");
const items = document.querySelector("#bag-items");
const total = document.querySelector("#bag-total");
const status = document.querySelector("#store-status");

function renderBag() {
  count.textContent = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  items.replaceChildren();
  let subtotal = 0;

  for (const [id, quantity] of cart) {
    const { name, price } = catalog.get(id);
    subtotal += price * quantity;
    const row = document.createElement("li");
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "text-button";
    remove.textContent = "Remove one";
    remove.setAttribute("aria-label", "Remove one " + name);
    remove.addEventListener("click", () => {
      if (quantity === 1) cart.delete(id);
      else cart.set(id, quantity - 1);
      saveBag();
      (items.querySelector("button") || bag.querySelector("button")).focus();
    });
    const label = document.createElement("span");
    label.textContent = name + " × " + quantity + " · " + money.format(price * quantity);
    row.append(label, remove);
    items.append(row);
  }

  if (!cart.size) {
    const empty = document.createElement("li");
    empty.textContent = "Your bag is empty.";
    items.append(empty);
  }
  total.textContent = money.format(subtotal);
}

function saveBag() {
  try {
    localStorage.setItem("techstore-bag", JSON.stringify([...cart]));
  } catch {
    // Retain the current page's bag even when storage is disabled.
  }
  renderBag();
}

document.querySelector("#open-bag").addEventListener("click", () => bag.showModal());
for (const button of document.querySelectorAll("[data-details]")) {
  button.addEventListener("click", () => {
    const { name, details: description } = catalog.get(button.dataset.details);
    details.querySelector("h2").textContent = name;
    details.querySelector("p").textContent = description;
    details.showModal();
  });
}

for (const button of document.querySelectorAll("[data-add]")) {
  button.addEventListener("click", () => {
    const id = button.dataset.add;
    const quantity = (cart.get(id) || 0) + 1;
    cart.set(id, quantity);
    saveBag();
    status.textContent = catalog.get(id).name + " added to bag. Quantity " + quantity + ".";
  });
}

document.querySelector("#product-filter")?.addEventListener("change", (event) => {
  for (const card of document.querySelectorAll("[data-category]")) {
    card.hidden = event.target.value !== "all" && event.target.value !== card.dataset.category;
  }
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  event.currentTarget.reset();
  document.querySelector("#contact-result").textContent = "Your demo enquiry was validated. TechStore does not send messages.";
});

renderBag();
