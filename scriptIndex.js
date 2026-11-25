/* Carrousel */

(function () {
    const slideDuree = 5000;
    const precedent = document.getElementById("carrouselPrecedent");
    const suivant = document.getElementById("carrouselSuivant");
    const $slides = document.querySelectorAll(".carrouselSlide");
    let $points;
    let intervalle;
    let slideActuelle = 0;
    
    function slideVers(index) {
        const total = $slides.length;
        slideActuelle = (index + total) % total;
        $slides.forEach($element => 
            $element.style.transform = `translateX(-${slideActuelle * 100}%)`
        );
        $points.forEach(($element, key) =>
            $element.className = `point ${key === slideActuelle? "actif": "inactif"}`
        );
    }
    function afficherSlide() {
        slideVers(slideActuelle + 1);
    }
    for (let i = 0; i < $slides.length; i++) {
        let pointClass = i == slideActuelle ? "actif" : "inactif";
        let $point = `<span data-slidId="${i}" class="point ${pointClass}"></span>`;
        document.querySelector(".carrouselPoints").innerHTML += $point;
    }
    $points = document.querySelectorAll(".point");
    $points.forEach(($element, key) =>
        $element.addEventListener("click", () => slideVers(key)) 
    );
    precedent.addEventListener("click", () => slideVers(slideActuelle - 1))
    suivant.addEventListener("click", () => slideVers(slideActuelle + 1))
    intervalle = setInterval(afficherSlide, slideDuree);
    $slides.forEach($element => {
        let debutX;
        let finX;
        $element.addEventListener("mouseenter", () => {
            clearInterval(intervalle);
        }, false)
        $element.addEventListener("mouseleave", () => {
            intervalle = setInterval(afficherSlide, slideDuree);
        }, false);
        $element.addEventListener("touchstart", (event) => {
            debutX = event.touches[0].clientX;
        });
        $element.addEventListener("touchend", (event) => {
            finX = event.changedTouches[0].clientX;
            if (debutX > finX) {
                slideVers(slideActuelle + 1);
            } else if (debutX < finX) {
                slideVers(slideActuelle - 1);
            }
        });        
    })
}) ()

async function chargerFilm($slides) {
    const titre = $slides.dataset.film;
    try {
        const reponse = await fetch(
            `https://www.omdbapi.com/?apikey=1c190a49&t=${encodeURIComponent(titre)}&plot=short`
        );
        const film = await reponse.json();
        if (film.Response === "False") {
            console.warn(`Film introuvable : ${titre}`);
            return;
        }
        $slides.querySelector("img").src = film.Poster;
        $slides.querySelector(".titre").textContent = film.Title;
        $slides.querySelector(".description").textContent = film.Plot;
    } catch (erreur) {
        console.error("Erreur API :", erreur);
    }
}

document.querySelectorAll(".carrouselSlide").forEach(chargerFilm)