// name, category, then the crop from merch.png: left, top, width
const products = [
  ["T-shirt", "Apparel", 590, 30, 460],
  ["Windbreaker", "Apparel", 975, 175, 440],
  ["Cap", "Apparel", 545, 500, 310],
  ["Socks", "Apparel", 1215, 700, 220],
  ["Tote bag", "Bags", 330, 270, 440],
  ["Gym bag", "Bags", 850, 340, 480],
  ["Drawstring bag", "Bags", 1196, 510, 340],
  ["Tumbler", "Essentials", 0, 370, 340],
  ["Notebook", "Essentials", 150, 420, 290],
  ["Sports towel", "Essentials", 930, 700, 300, "towel.png"],
  ["Lanyard", "Accessories", 735, 640, 330],
  ["Keychain", "Accessories", 280, 730, 170],
  ["Wristband", "Accessories", 412, 750, 160],
  ["Sticker", "Accessories", 30, 700, 250],
  ["Patch", "Accessories", 583, 755, 150]
];
const $ = (id) => document.getElementById(id);
let category = "All";
let chosen = "";

// Use the product's own photo if it has one; otherwise crop merch.png
function crop(box, [, , x, y, w, photo]) {
  box.style.backgroundImage = photo ? `url("images/${photo}")` : "";
  box.style.backgroundSize = photo ? "contain" : `${153600 / w}%`;
  box.style.backgroundPosition = photo ? "center" : `${(x / (1536 - w)) * 100}% ${(y / (1024 - w)) * 100}%`;
}

function updateLink() {
  const body = `Item: ${chosen}\nColor: ${$("color").value}\nSize: ${$("sizeRow").hidden ? "N/A" : $("size").value}\nQuantity: ${$("qty").value}\nName: ${$("custom").value}`;
  $("send").href = `mailto:mountaineersbrave@gmail.com?subject=${encodeURIComponent("Inquiry: " + chosen)}&body=${encodeURIComponent(body)}`;
}

function openProduct(product) {
  chosen = product[0];
  $("name").textContent = chosen;
  $("sizeRow").hidden = !["T-shirt", "Windbreaker", "Socks"].includes(chosen);
  crop($("bigPic"), product);
  updateLink();
  $("product").showModal();
}

function showItems() {
  $("items").innerHTML = "";
  const text = $("shopSearch").value.toLowerCase();
  products
    .filter((p) => (category === "All" || p[1] === category) && p[0].toLowerCase().includes(text))
    .forEach((p) => {
      const card = document.createElement("button");
      card.className = "item";
      card.innerHTML = `<div class="pic"></div><strong>${p[0]}</strong><span class="price">Price TBA</span>`;
      crop(card.querySelector(".pic"), p);
      card.addEventListener("click", () => openProduct(p));
      $("items").appendChild(card);
    });
}

["All", "Apparel", "Bags", "Essentials", "Accessories"].forEach((label) => {
  const chip = document.createElement("button");
  chip.textContent = label;
  if (label === "All") chip.className = "active";
  chip.addEventListener("click", () => {
    category = label;
    document.querySelectorAll("#chips button").forEach((b) => b.classList.toggle("active", b === chip));
    showItems();
  });
  $("chips").appendChild(chip);
});

$("shopSearch").addEventListener("input", showItems);
$("close").addEventListener("click", () => $("product").close());
$("product").addEventListener("input", updateLink);
showItems();