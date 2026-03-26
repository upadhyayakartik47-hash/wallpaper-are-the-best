const wallpapers = [
  {src: "wallpapers/wall1.jpg", category: "nature"},
  {src: "wallpapers/wall2.jpg", category: "anime"},
  {src: "wallpapers/wall3.jpg", category: "cars"},
  {src: "wallpapers/wall4.jpg", category: "nature"}
];

const container = document.getElementById("wallpapers");

function displayWalls(data) {
  container.innerHTML = "";
  data.forEach(wall => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `<img src="${wall.src}" onclick="openModal('${wall.src}')">`;

    container.appendChild(div);
  });
}

displayWalls(wallpapers);

// FILTER
function filterCategory(cat) {
  if (cat === "all") {
    displayWalls(wallpapers);
  } else {
    const filtered = wallpapers.filter(w => w.category === cat);
    displayWalls(filtered);
  }
}

// SEARCH
document.getElementById("search").addEventListener("input", function () {
  const value = this.value.toLowerCase();
  const filtered = wallpapers.filter(w => w.category.includes(value));
  displayWalls(filtered);
});

// SCROLL
function scrollToWallpapers() {
  document.getElementById("wallpapers").scrollIntoView({behavior: "smooth"});
}

// MODAL
function openModal(src) {
  document.getElementById("modal").style.display = "block";
  document.getElementById("modalImg").src = src;
  document.getElementById("downloadBtn").href = src;
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}