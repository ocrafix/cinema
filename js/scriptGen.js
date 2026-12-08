// classe film

export class Film {
    constructor(titre) {
        this.reponseShort = fetch(
            `https://www.omdbapi.com/?apikey=178d6b2c&t=${encodeURIComponent(titre)}&plot=short&type=movie`
        ).then((reponse) => reponse.json());
        this.reponseFull = fetch(
            `https://www.omdbapi.com/?apikey=178d6b2c&t=${encodeURIComponent(titre)}&plot=full&type=movie`
        ).then((reponse) => reponse.json());
    };

    async recupererAffiche() {
        const film = await this.reponseShort;

        if (film.Response === "False") {
            return null;
        };

        if (!film.Poster || film.Poster === "N/A") {
            const poster = "./images/Poster_de_film_introuvable.png";
            return poster;
        } else {
            const poster = film.Poster;
            return poster;
        };
    };

    async recupererTitre() {
        const film = await this.reponseShort;

        if (film.Response === "False") {
            return null;
        };

        if (film.Title === "N/A") {
            const titre = "Titre introuvable";
            return titre;
        } else {
            const titre = film.Title;
            return titre;
        };
    };

    async recupererSynopsisCourt() {
        const film = await this.reponseShort;

        if (film.Response === "False") {
            return null;
        };

        if (film.Plot === "N/A") {
            const synopsisCourt = "";
            return synopsisCourt;
        } else {
            const synopsisCourt = film.Plot;
            return synopsisCourt;
        };
    };

    async recupererSynopsisLong() {
        const film = await this.reponseFull;

        if (film.Response === "False") {
            return null;
        };

        if (film.Plot === "N/A") {
            const synopsisLong = "";
            return synopsisLong;
        } else {
            const synopsisLong = film.Plot;
            return synopsisLong;
        };
    };

    async recupererGenres() {
        const film = await this.reponseShort;

        if (film.Response === "False") {
            return null;
        };

        if (film.Genre === "N/A") {
            const genres = [];
            return genres;
        } else {
            const genres = film.Genre.split(", ");
            return genres;
        };
    };

    async recupererActeurs() {
        const film = await this.reponseShort;

        if (film.Response === "False") {
            return null;
        };

        if (film.Actors === "N/A") {
            const acteurs = [];
            return acteurs;
        } else {
            const acteurs = film.Actors.split(", ");
            return acteurs;
        };
    };

    async recupererNote() {
        const film = await this.reponseShort;
        
        if (film.Response === "False") {
            return null;
        };

        if (film.imdbRating === "N/A") {
            const note = "?";
            return `${note}/ 10`;
        } else {
            const note = film.imdbRating;
            return `${note}/ 10`;
        };
    };
}

// fonctions gen

export async function remplirCarte(carte, nom, avecResume = false) {
    const film = new Film(nom);

    try {
        const image = await film.recupererAffiche();
        const titre = await film.recupererTitre();
        const resume = await film.recupererSynopsisCourt();

        if (titre === null) {
            console.error(`Film introuvable : ${nom}`);
            carte.remove();
            return;
        }

        const img = document.createElement("img");
        img.onerror = () => {
            img.onerror = null;
            img.src = "./images/Poster_de_film_introuvable.png";
        };
        img.src = image;
        img.alt = `Poster de ${nom}`;
        carte.appendChild(img);

        const h4 = document.createElement("h4");
        h4.className = "titre";
        h4.textContent = titre;
        carte.appendChild(h4);

        if (avecResume) {
            const p = document.createElement("p");
            p.className = "description";
            p.textContent = resume;
            carte.appendChild(p);
        }        

        const lien = document.createElement("a");
        lien.className = "boutonAccesFilm";
        lien.href = `movie.html?film=${encodeURIComponent(nom)}`;
        lien.textContent = "Accès au film";
        carte.appendChild(lien);
    } catch (erreur) {
        console.error(erreur);
        carte.remove()
    }
}; 