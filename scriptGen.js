async function chargerFilm(affiche) {
    const titre = affiche.dataset.film;
    try {
        const reponse = await fetch(
            `https://www.omdbapi.com/?apikey=1c190a49&t=${encodeURIComponent(titre)}&plot=short`
        );
        const film = await reponse.json();
        if (film.Response === "False") {
            console.warn(`Film introuvable : ${titre}`);
            return;
        }

        const img = affiche.querySelector("img");
        img.onerror = () => {
            img.src = "./images/logo.png";
            img.onerror = null;
        };
        img.src = film.Poster !== "N/A" ? film.Poster : "./images/logo.png";
        img.alt = `Poster de ${film.Title}`;

        affiche.querySelector(".titre").textContent = film.Title;

        const description = affiche.querySelector(".description");
        if (description) description.textContent = film.Plot;
    } catch (erreur) {
        console.error("Erreur API :", erreur);
    }
}