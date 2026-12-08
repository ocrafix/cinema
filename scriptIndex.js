/* Carrousel */

(function () {
    const slideDuree = 5000;
    const precedent = document.getElementById("carrouselPrecedent");
    const suivant = document.getElementById("carrouselSuivant");
    const slides = document.querySelectorAll(".carrouselSlide");
    let points;
    let intervalle;
    let slideActuelle = 0;
    
    function slideVers(index) {
        const total = slides.length;
        slideActuelle = (index + total) % total;
        slides.forEach(element => 
            element.style.transform = `translateX(-${slideActuelle * 100}%)`
        );
        points.forEach((element, key) =>
            element.className = `point ${key === slideActuelle? "actif": "inactif"}`
        );
    }
    function afficherSlide() {
        slideVers(slideActuelle + 1);
    }
    for (let i = 0; i < slides.length; i++) {
        let pointClass = i == slideActuelle ? "actif" : "inactif";
        let point = `<span data-slidId="${i}" class="point ${pointClass}"></span>`;
        document.querySelector(".carrouselPoints").innerHTML += point;
    }
    points = document.querySelectorAll(".point");
    points.forEach((element, key) =>
        element.addEventListener("click", () => slideVers(key)) 
    );
    precedent.addEventListener("click", () => slideVers(slideActuelle - 1))
    suivant.addEventListener("click", () => slideVers(slideActuelle + 1))
    intervalle = setInterval(afficherSlide, slideDuree);
    slides.forEach(element => {
        let debutX;
        let finX;
        element.addEventListener("mouseenter", () => {
            clearInterval(intervalle);
        }, false)
        element.addEventListener("mouseleave", () => {
            intervalle = setInterval(afficherSlide, slideDuree);
        }, false);
        element.addEventListener("touchstart", (event) => {
            debutX = event.touches[0].clientX;
        });
        element.addEventListener("touchend", (event) => {
            finX = event.changedTouches[0].clientX;
            if (debutX > finX) {
                slideVers(slideActuelle + 1);
            } else if (debutX < finX) {
                slideVers(slideActuelle - 1);
            }
        });        
    })
}) ()



const boutonPlus = document.getElementById("afficherPlus");
const zoneTendence = document.getElementById("afficherPlusTendence");





document.querySelectorAll(".carrouselSlide").forEach(chargerFilm);
const listeFilms = [
    [
        "The Shawshank Redemption",
        "The Godfather",
        "The Dark Knight",
        "The Godfather Part II",
        "12 Angry Men",
        "Schindler's List",
        "The Lord of the Rings: The Return of the King",
        "Pulp Fiction",
        "The Lord of the Rings: The Fellowship of the Ring",
        "The Good, the Bad and the Ugly",
        "Forrest Gump"
    ],
    [
        "Fight Club",
        "Inception",
        "The Lord of the Rings: The Two Towers",
        "Star Wars: Episode V - The Empire Strikes Back",
        "The Matrix",
        "Goodfellas",
        "One Flew Over the Cuckoo's Nest",
        "Interstellar",
        "It's a Wonderful Life"
    ],
    [
        "Seven Samurai",
        "The Silence of the Lambs",
        "Saving Private Ryan",
        "City of God",
        "Life Is Beautiful",
        "The Green Mile",
        "Terminator 2: Judgment Day",
        "Back to the Future",
        "Spirited Away",
        "The Pianist",
        "Parasite"
    ]
];

let idFilmscharges = 0;


boutonPlus.addEventListener("click", () => {
    const liste = listeFilms[idFilmscharges];
    idFilmscharges++;

    liste.forEach((titre) => {
        const carte = document.createElement("div");
        carte.className = "zone";
        carte.dataset.film = titre;
        carte.innerHTML = `
            <img src="" alt="">
            <h4 class="titre"></h4>`;
        zoneTendence.appendChild(carte);
        chargerFilm(carte)
    });

    if (idFilmscharges >= listeFilms.length) {
        boutonPlus.hidden = true;
    }
});