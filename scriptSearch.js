// variables

const recherche = document.querySelector("#recherche");
const resultats = document.querySelector("#resultats");
const message = document.querySelector("#message");

// fonctions

async function rechercherFilms(terme) {
    try {
        const reponse = await fetch(
            `https://www.omdbapi.com/?apikey=1c190a49&s=${encodeURIComponent(terme)}&type=movie`
        );

        const data = await reponse.json();

        resultats.innerHTML = ""
        message.textContent = ""

        if (data.Response ==="False") {
            message.textContent = `Aucun film trouvé...`;
            return;
        };

        afficherFilms(data.Search);
    } catch (erreur) {
        console.error("Erreur API :", erreur);
    }
}

function afficherFilms(films) {
    const filmsAvecAffiche = films.filter((film) => film.Poster !== "N/A");

    if (filmsAvecAffiche.length === 0) {
        message.textContent = "Aucun film trouvé...";
        return;
    }


    filmsAvecAffiche.forEach((film) => {
        const zone = document.createElement("div");
        zone.className = "zone";
        zone.dataset.film = film.Title;

        zone.innerHTML = `
            <img src="" alt="">
            <h3 class="titre"></h3>`;
        
        resultats.appendChild(zone);

        chargerFilm(zone);
    });
        
};

async function chargerFilm(zone) {
    const titre = zone.dataset.film;
    try {
        const reponse = await fetch(
            `https://www.omdbapi.com/?apikey=1c190a49&t=${encodeURIComponent(titre)}&plot=short`
        );
        const film = await reponse.json();
        if (film.Response === "False" || film.Poster === "N/A") {
            zone.remove()
            return;
        };

        img = zone.querySelector("img");
        img.onerror = () => zone.remove();
        img.src = film.Poster;
        img.alt = `Poster de ${film.Title}`;
        zone.querySelector(".titre").textContent = film.Title;
    } catch (erreur) {
        console.error("Erreur API :", erreur);
    }
}


// ecouteurs

recherche.addEventListener("input", () => {
    const terme = recherche.value.trim();

    if (terme.length < 3) {
        resultats.innerHTML = "";
        message.textContent = "";
        return;
    }
    
    rechercherFilms(terme);

});

boutonPlus.addEventListener("click", )