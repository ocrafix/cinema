// imports

import {Film} from "./scriptGen.js";
import {remplirCarte} from "./scriptGen.js";

// variables

const recherche = document.querySelector("#recherche");
const resultats = document.querySelector("#resultats");
const message = document.querySelector("#message");
const boutonPlus = document.querySelector("#afficherPlus");

let minuteur;
let derniereRecherche = 0;
let termeActuel = "";
let pageActuelle = 1;
let dejaVus = new Set(); // évite les doublons entre deux pages

// fonctions

function nouvelleRecherche(terme) {
    derniereRecherche++;
    termeActuel = terme;
    pageActuelle = 1;
    dejaVus = new Set();
    resultats.innerHTML = "";
    message.textContent = "";
    boutonPlus.hidden = true;
    chargerPage();
}

async function chargerPage() {
    const idRecherche = derniereRecherche;
    boutonPlus.disabled = true;

    try {
        const reponse = await fetch(
            `https://www.omdbapi.com/?apikey=178d6b2c&s=${encodeURIComponent(termeActuel)}&type=movie&page=${pageActuelle}`
        );
        const data = await reponse.json();

        if (idRecherche !== derniereRecherche) return;

        if (data.Response === "False") {
            if (pageActuelle === 1) {
                message.textContent = `Aucun film trouvé pour « ${termeActuel} »`;
            }
            boutonPlus.hidden = true;
            return;
        }

        data.Search.forEach((resultat) => {
            if (dejaVus.has(resultat.imdbID)) return;
            dejaVus.add(resultat.imdbID);

            const zone = document.createElement("div");
            zone.className = "zone";
            resultats.appendChild(zone); // ajoutée tout de suite : l'ordre est gardé
            remplirCarte(zone, resultat.Title);
        });

        // Le bouton disparaît quand toutes les pages ont été chargées
        const fin = pageActuelle * 10 >= Number(data.totalResults);
        pageActuelle++;
        boutonPlus.hidden = fin;
    } catch (erreur) {
        console.error("Erreur API :", erreur);
        message.textContent = "Erreur de chargement, réessaie.";
    } finally {
        if (idRecherche === derniereRecherche) {
            boutonPlus.disabled = false;
        }
    }
}

// ecouteurs

recherche.addEventListener("input", () => {
    clearTimeout(minuteur);
    const terme = recherche.value.trim();

    if (terme.length < 3) {
        derniereRecherche++; // annule les requêtes en cours
        resultats.innerHTML = "";
        message.textContent = "";
        boutonPlus.hidden = true;
        return;
    }

    minuteur = setTimeout(() => nouvelleRecherche(terme), 400);
});

boutonPlus.addEventListener("click", chargerPage);