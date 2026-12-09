let score = 0;

const baseNames = {
  2: "Binaire (2)",
  8: "Octal (8)",
  10: "Décimal (10)",
  16: "Hexadécimal (16)",
};

// Fonction de validation de l'entrée selon la base
function isValidNumber(numStr, base) {
  const regexMap = {
    2: /^[01]+$/i,
    8: /^[0-7]+$/i,
    10: /^[0-9]+$/i,
    16: /^[0-9A-F]+$/i,
  };
  return regexMap[base].test(numStr.trim());
}

// Fonction principale de conversion
function convertBase(numStr, fromBase, toBase) {
  const decimalValue = parseInt(numStr.trim(), fromBase);
  return decimalValue.toString(toBase).toUpperCase();
}

// Cacher les alertes
function hideAlerts() {
  document.getElementById("alertSuccess").classList.add("hidden");
  document.getElementById("alertError").classList.add("hidden");
}

// Ajouter une ligne dans l'historique
function addToHistory(num, fromBase, toBase, result) {
  const tbody = document.getElementById("historyBody");
  const now = new Date();
  const dateStr =
    now.toLocaleDateString("fr-FR") +
    " - " +
    now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  const tr = document.createElement("tr");
  tr.innerHTML = `
<td><strong>${num.toUpperCase()}</strong></td>
<td>${baseNames[fromBase]}</td>
<td>${baseNames[toBase]}</td>
<td><strong>${result}</strong></td>
<td>${dateStr}</td>
<td><button class="delete-row" onclick="this.closest('tr').remove()">🗑️</button></td>
`;
  tbody.prepend(tr);
}

// Bouton "Vérifier" (Mode Défi)
document.getElementById("verifyBtn").addEventListener("click", () => {
  const numInput = document.getElementById("numberInput").value.trim();
  const fromBase = parseInt(document.getElementById("fromBase").value);
  const toBase = parseInt(document.getElementById("toBase").value);
  const userAnswer = document
    .getElementById("userAnswer")
    .value.trim()
    .toUpperCase();

  if (!numInput || !isValidNumber(numInput, fromBase)) {
    alert(`Veuillez entrer un nombre valide pour la base ${fromBase} !`);
    return;
  }

  if (!userAnswer) {
    alert("Entrez votre réponse dans la case mission avant de vérifier !");
    return;
  }

  const correctResult = convertBase(numInput, fromBase, toBase);
  hideAlerts();

  if (userAnswer === correctResult) {
    score++;
    document.getElementById("score").textContent = score;
    document.getElementById("alertSuccess").classList.remove("hidden");
  } else {
    document.getElementById("correctAnswerText").textContent = correctResult;
    document.getElementById("alertError").classList.remove("hidden");
  }

  addToHistory(numInput, fromBase, toBase, correctResult);
  document.getElementById("userAnswer").value = "";
});

// Bouton "Convertir" (Conversion directe sans défi)
document.getElementById("convertBtn").addEventListener("click", () => {
  const numInput = document.getElementById("numberInput").value.trim();
  const fromBase = parseInt(document.getElementById("fromBase").value);
  const toBase = parseInt(document.getElementById("toBase").value);

  if (!numInput || !isValidNumber(numInput, fromBase)) {
    alert(`Veuillez entrer un nombre valide pour la base ${fromBase} !`);
    return;
  }

  const correctResult = convertBase(numInput, fromBase, toBase);
  hideAlerts();
  document.getElementById("correctAnswerText").textContent = correctResult;
  document.getElementById("alertError").classList.remove("hidden");
  addToHistory(numInput, fromBase, toBase, correctResult);
});

// Vider l'historique
document.getElementById("clearHistoryBtn").addEventListener("click", () => {
  document.getElementById("historyBody").innerHTML = "";
});
