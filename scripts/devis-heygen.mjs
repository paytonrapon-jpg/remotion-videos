// Devis d'une vidéo avatar HeyGen, AVANT toute génération (ne contacte pas HeyGen).
//
//   npm run devis -- chemin/du/script.txt
//
// HeyGen ne propose pas d'estimation gratuite pour les vidéos d'avatar (POST /v3/videos),
// donc le devis part du tarif réellement facturé sur ce compte : 2,5166 crédits pour 65,6 s
// (vidéo « spirituel », 26/12/2026), soit environ 0,038 $ par seconde.

import fs from "node:fs";

const RATE_PER_SECOND = 2.5166 / 65.6;
// Débit de la voix « Nathy » mesuré sur la même vidéo : 178 mots en 65,6 s.
const WORDS_PER_SECOND = 178 / 65.6;

const file = process.argv[2];
if (!file) {
  console.error("Indique le fichier du script : npm run devis -- script.txt");
  process.exit(1);
}

const words = fs.readFileSync(file, "utf8").split(/\s+/).filter(Boolean).length;
const seconds = words / WORDS_PER_SECOND;
const cost = seconds * RATE_PER_SECOND;

console.log(`Script : ${words} mots`);
console.log(`Durée estimée : ${Math.round(seconds)} s`);
console.log(`Coût estimé : ${cost.toFixed(2)} $ (une seule génération ; une vidéo annulée est facturée quand même)`);
