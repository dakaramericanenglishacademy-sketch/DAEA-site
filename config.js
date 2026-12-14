/* ============================================================
   RÉGLAGES DU SITE DAEA : c'est le seul fichier à modifier
   pour le formulaire et les réseaux sociaux.
   ============================================================ */
window.SITE_CONFIG = {

  // Adresse qui reçoit les préinscriptions (voir le guide).
  // Collez ici l'URL du script Google (se termine par /exec)
  // ou l'URL Formspree (https://formspree.io/f/xxxxxxx).
  // Laissez vide "" tant que ce n'est pas configuré :
  // le formulaire utilisera alors seulement WhatsApp et email.
  formEndpoint: "",

  // Liens de vos réseaux sociaux. Laissez "" pour ne rien afficher.
  social: {
    facebook:  "https://www.facebook.com/share/1HYq31V67L/",   // ex : "https://www.facebook.com/votrepage"
    instagram: "https://www.instagram.com/dakaramericanenglishacademy",   // ex : "https://www.instagram.com/votrecompte"
    tiktok:    "https://www.tiktok.com/@dakar.american.en",   // ex : "https://www.tiktok.com/@votrecompte"
    youtube:   "https://www.youtube.com/@DakarAmericanEnglishAcademy"    // ex : "https://www.youtube.com/@votrechaine"
  }
};

/* Affichage des réseaux sociaux dans le pied de page (ne rien changer ci-dessous) */
document.addEventListener("DOMContentLoaded", function(){
  var s = (window.SITE_CONFIG || {}).social || {};
  var noms = {facebook:"Facebook", instagram:"Instagram", tiktok:"TikTok", youtube:"YouTube"};
  var liens = Object.keys(noms).filter(function(k){ return /^https?:\/\//.test(s[k] || ""); });
  if(!liens.length) return;
  var footer = document.querySelector("footer");
  if(!footer) return;
  var box = document.createElement("div");
  box.className = "socials";
  liens.forEach(function(k){
    var a = document.createElement("a");
    a.href = s[k]; a.textContent = noms[k]; a.target = "_blank"; a.rel = "noopener";
    box.appendChild(a);
  });
  footer.appendChild(box);
});
