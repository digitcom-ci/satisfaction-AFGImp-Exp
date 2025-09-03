document.getElementById("satisfactionForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let date = document.getElementById("date").value || "Non précisé";
  let client = document.getElementById("client").value || "Anonyme";
  let contact = document.getElementById("contact").value;
  let produit = document.getElementById("produit").value || "Non précisé";

  let accueil = document.getElementById("accueil").value;
  let sourcing = document.getElementById("sourcing").value;
  let devis = document.getElementById("devis").value;
  let suivi = document.getElementById("suivi").value;
  let delai = document.getElementById("delai").value;
  let qualite = document.getElementById("qualite").value;
  let budget = document.getElementById("budget").value;
  let equipe = document.getElementById("equipe").value;

  let commentaires = document.getElementById("commentaires").value || "Aucun";
  let note = document.getElementById("note").value || "Non noté";
  let recommander = document.getElementById("recommander").value;

  let message =
    `📋 FICHE DE SATISFACTION – AFG IMPORT-EXPORT\n\n` +
    `📆 Date : ${date}\n` +
    `👤 Client : ${client}\n` +
    `📞 Contact : ${contact}\n` +
    `📦 Produit/Service : ${produit}\n\n` +
    `✅ Évaluation :\n` +
    `- Accueil : ${accueil}\n` +
    `- Sourcing : ${sourcing}\n` +
    `- Devis/Prix : ${devis}\n` +
    `- Suivi : ${suivi}\n` +
    `- Délai : ${delai}\n` +
    `- Qualité : ${qualite}\n` +
    `- Budget : ${budget}\n` +
    `- Équipe : ${equipe}\n\n` +
    `💬 Commentaires : ${commentaires}\n` +
    `⭐ Note : ${note}/10\n` +
    `👉 Recommander : ${recommander}`;

  // Numéro WhatsApp de réception (remplacer par ton numéro)
  let phoneNumber = "2250797484729";

  let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank");
});