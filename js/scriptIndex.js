// imports

import {Film} from "./scriptGen.js";
import {remplirCarte} from "./scriptGen.js";

// recuperation elements

const boutonPlus = document.getElementById("afficherPlus");
const zoneTendence = document.getElementById("afficherPlusTendence");
let zoneRemplissageCarrousel = document.getElementById("carrouselInter");
let idFilmscharges = 0;

// variables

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

const listeFilmAffiche = [
    "Harry Potter and the Goblet of Fire",
    "Star Wars: Episode IV - A New Hope",
    "Miss Peregrine's Home for Peculiar Children",
    "Taxi 2",
    "Kaamelott: First Installment",
];



// Carrousel

listeFilmAffiche.forEach((titre) => {
    const div = document.createElement("div");
    div.className = "carrouselSlide";
    remplirCarte(div,titre,true);
    zoneRemplissageCarrousel.appendChild(div)
});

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
    intervalle = setInterval(afficherSlide, slideDuree);
    precedent.addEventListener("click", () => {
        slideVers(slideActuelle - 1);
        clearInterval(intervalle);
        intervalle = setInterval(afficherSlide, slideDuree);
    });
    suivant.addEventListener("click", () => {
        slideVers(slideActuelle + 1);
        clearInterval(intervalle);
        intervalle = setInterval(afficherSlide, slideDuree);
    });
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
}) ();

// plus de films

boutonPlus.addEventListener("click", () => {
    const liste = listeFilms[idFilmscharges];
    idFilmscharges++;

    liste.forEach((titre) => {
        const zone = document.createElement("div");
        zone.className = "zone";
        remplirCarte(zone, titre);
        zoneTendence.appendChild(zone);
    });

    if (idFilmscharges >= listeFilms.length) {
        boutonPlus.hidden = true;
    }
});