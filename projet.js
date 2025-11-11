const form = document.getElementById("form-tache");
const input = document.getElementById("tache");
const liste = document.getElementById("liste-taches");
const toucheAffichee = document.getElementById("touche-appuyee");
const totalTaches = document.getElementById("total-taches");
const tachesTerminees = document.getElementById("taches-terminees");

form.addEventListener("submit", (e) => {
  e.preventDefault(); 

  const texte = input.value.trim();
  if (texte === "") return;

  ajouterTache(texte);
  input.value = "";
  majStats();
});

function ajouterTache(texte) {
  const emptyMsg = liste.querySelector(".empty-message");
  if (emptyMsg) emptyMsg.remove();

  const li = document.createElement("li");
  li.textContent = texte;
  li.classList.add("new-task");

  liste.appendChild(li);
}

liste.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("termine");
    e.target.style.textDecoration = e.target.classList.contains("termine")
      ? "line-through"
      : "none";
    e.target.style.opacity = e.target.classList.contains("termine") ? "0.6" : "1";
    majStats();
  }
});

liste.addEventListener("dblclick", (e) => {
  if (e.target.tagName === "LI") {
    e.target.remove();
    if (liste.children.length === 0) {
      const msg = document.createElement("div");
      msg.className = "empty-message";
      msg.textContent = "Aucune tâche pour le moment. Ajoutez-en une !";
      liste.appendChild(msg);
    }
    majStats();
  }
});

document.addEventListener("keydown", (e) => {
  let key = e.key;

  if (key === " ") key = "Espace";
  if (key === "Enter") key = "Entrée";
  if (key === "Escape") key = "Échap";

  toucheAffichee.textContent = `⌨️ Touche pressée : ${key}`;
  toucheAffichee.style.backgroundColor = "#00b894";
  toucheAffichee.style.color = "white";
  setTimeout(() => {
    toucheAffichee.style.backgroundColor = "#2d3436";
    toucheAffichee.style.color = "#00b894";
  }, 200);
});

function majStats() {
  const taches = liste.querySelectorAll("li");
  const terminees = liste.querySelectorAll(".termine");

  totalTaches.textContent = `Total: ${taches.length} tâche(s)`;
  tachesTerminees.textContent = `Terminées: ${terminees.length}`;
}
