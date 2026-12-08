// imports

import {Film} from "./scriptGen.js";
import {remplirCarte} from "./scriptGen.js";

// variables

const url = new URLSearchParams(window.location.search);
const nom = url.get("film");

const elAffiche = document.getElementById("filmAffiche");
const elTitre = document.getElementById("filmTitre");
const elSynopsis = document.getElementById("filmSynopsis");
const elGenres = document.getElementById("filmGenres");
const elNote = document.getElementById("filmNote");
const elActeurs = document.getElementById("filmActeurs");

// fonctions

function remplirEtiquettes(zone, liste) {
    zone.replaceChildren();
    liste.forEach((texte) => {
        const span = document.createElement("span");
        span.className = "etiquette";
        span.textContent = texte;
        zone.appendChild(span);
    });
}

async function afficherFilm(nom) {
    const film = new Film(nom);

    try {
        const [affiche, titre, synopsis, genres, acteurs, note] = await Promise.all([
            film.recupererAffiche(),
            film.recupererTitre(),
            film.recupererSynopsisLong(),
            film.recupererGenres(),
            film.recupererActeurs(),
            film.recupererNote(),
        ]);

        if (titre === null) {
            elTitre.textContent = "Film introuvable";
            elAffiche.hidden = true;
            return;
        }

        document.title = `${titre} - Cinéma`;

        elAffiche.onerror = () => {
            elAffiche.onerror = null;
            elAffiche.src = "./images/Poster_de_film_introuvable.png";
        };
        elAffiche.src = affiche;
        elAffiche.alt = `Poster de ${titre}`;

        elTitre.textContent = titre;
        elSynopsis.textContent = synopsis;
        elNote.textContent = `Note : ${note}`;
        remplirEtiquettes(elGenres, genres);
        remplirEtiquettes(elActeurs, acteurs);
    } catch (erreur) {
        console.error("Erreur API :", erreur);
        elTitre.textContent = "Erreur de chargement, réessayez.";
    }
}

// lancement

if (nom) {
    afficherFilm(nom);
} else {
    elTitre.textContent = "Aucun film demandé";
    elAffiche.hidden = true;
}