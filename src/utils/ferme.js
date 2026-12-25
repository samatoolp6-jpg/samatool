// Profil de la ferme : choisi à l'inscription, modifiable dans les paramètres
const GENRES = ['cultures', 'elevage', 'integree', 'maraichage', 'autre'];
const ESPECES = ['bovin', 'ovin', 'caprin', 'equin', 'porcin', 'volaille'];
const AVEC_ELEVAGE = ['elevage', 'integree'];

// Nettoie les champs reçus : renvoie { nom, genre, elevage } ou null si le type de ferme est invalide
function nettoyerFerme(b) {
  if (!GENRES.includes(b.typeFerme)) return null;
  const elevage = AVEC_ELEVAGE.includes(b.typeFerme) && Array.isArray(b.elevage)
    ? [...new Set(b.elevage.filter((e) => ESPECES.includes(e)))] : [];
  return { nom: String(b.nomFerme || '').trim().slice(0, 100) || undefined, genre: b.typeFerme, elevage };
}

const norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Le type d'intrus détecté (ex. « bovin », « ovin_caprin ») est-il une espèce élevée par l'exploitant ?
function especeDeLaFerme(typeIntrus, elevage) {
  const t = norm(typeIntrus);
  return (elevage || []).some((e) => t.includes(e) || (e === 'volaille' && /poule|poulet|volaille/.test(t)));
}

module.exports = { GENRES, ESPECES, nettoyerFerme, especeDeLaFerme };
