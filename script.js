const pages = [...document.querySelectorAll(".page")];
const dotsWrap = document.getElementById("pageDots");
const counter = document.getElementById("pageCounter");
const prev = document.getElementById("prevBtn");
const next = document.getElementById("nextBtn");
let current = 0;

pages.forEach((page, i) => {
  const dot = document.createElement("button");
  dot.className = "dot" + (i === 0 ? " active" : "");
  dot.setAttribute("aria-label", `Go to page ${i + 1}`);
  dot.addEventListener("click", () => showPage(i));
  dotsWrap.appendChild(dot);
});

function showPage(index) {
  current = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => page.classList.toggle("active", i === current));
  [...dotsWrap.children].forEach((dot, i) => dot.classList.toggle("active", i === current));
  counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
  prev.disabled = current === 0;
  next.disabled = current === pages.length - 1;
  window.scrollTo({ top: 0, behavior: "smooth" });
}
prev.addEventListener("click", () => showPage(current - 1));
next.addEventListener("click", () => showPage(current + 1));
document.querySelectorAll("[data-next]").forEach(button => button.addEventListener("click", () => showPage(current + 1)));
document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") showPage(current + 1);
  if (event.key === "ArrowLeft") showPage(current - 1);
});
document.getElementById("sparkleBtn").addEventListener("click", () => {
  const sparkle = document.createElement("span");
  sparkle.textContent = "✦";
  sparkle.className = "pop-sparkle";
  sparkle.style.left = `${15 + Math.random() * 70}%`;
  sparkle.style.top = `${12 + Math.random() * 70}%`;
  document.querySelector(".page.active").appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1200);
});
