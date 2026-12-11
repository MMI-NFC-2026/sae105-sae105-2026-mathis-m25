/*
 * Pages concernées : atelier-crevaison.html, atelier-freins.html
 * Interaction : agrandissement des photos de la fiche (photo principale et galerie)
 * en superposition avec boutons Précédent, Suivant, Fermer, retour au scroll d'origine
 * et affichage de la légende lorsqu'elle existe (Issue #3).
 */

document.addEventListener("DOMContentLoaded", () => {
    const photos = Array.from(
        document.querySelectorAll(".fiche-atelier figure img, .galerie-atelier figure img")
    );

    if (photos.length === 0) return;

    let indexActuel = 0;
    let positionScroll = 0;
    let declencheur = null;

    // Création de la fenêtre modale d'agrandissement
    const modale = document.createElement("div");
    modale.className = "lightbox";
    modale.setAttribute("role", "dialog");
    modale.setAttribute("aria-modal", "true");
    modale.setAttribute("aria-label", "Aperçu agrandi de la photo");
    modale.hidden = true;

    modale.innerHTML = `
        <div class="lightbox__boite">
            <button type="button" class="lightbox__fermer" aria-label="Fermer l’aperçu">Fermer</button>
            <figure class="lightbox__figure">
                <img class="lightbox__image" src="" alt="">
                <figcaption class="lightbox__legende"></figcaption>
            </figure>
            <div class="lightbox__actions">
                <button type="button" class="lightbox__prec">Précédent</button>
                <button type="button" class="lightbox__suiv">Suivant</button>
            </div>
        </div>
    `;

    document.body.appendChild(modale);

    const imgModale = modale.querySelector(".lightbox__image");
    const legendeModale = modale.querySelector(".lightbox__legende");
    const btnFermer = modale.querySelector(".lightbox__fermer");
    const btnPrec = modale.querySelector(".lightbox__prec");
    const btnSuiv = modale.querySelector(".lightbox__suiv");

    const recupererLegende = (img) => {
        const figure = img.closest("figure");
        const figcaption = figure ? figure.querySelector("figcaption") : null;
        return figcaption ? figcaption.textContent.trim() : "";
    };

    const afficherPhoto = (index) => {
        indexActuel = (index + photos.length) % photos.length;
        const photo = photos[indexActuel];
        imgModale.src = photo.currentSrc || photo.src;
        imgModale.alt = photo.alt;

        const legende = recupererLegende(photo);
        if (legende) {
            legendeModale.textContent = legende;
            legendeModale.hidden = false;
        } else {
            legendeModale.textContent = "";
            legendeModale.hidden = true;
        }
    };

    const ouvrirLightbox = (index, elementDeclencheur) => {
        positionScroll = window.scrollY;
        declencheur = elementDeclencheur;
        afficherPhoto(index);
        modale.hidden = false;
        document.body.classList.add("lightbox-ouverte");
        btnFermer.focus();
    };

    const fermerLightbox = () => {
        modale.hidden = true;
        document.body.classList.remove("lightbox-ouverte");
        window.scrollTo(0, positionScroll);
        if (declencheur) {
            declencheur.focus();
        }
    };

    photos.forEach((photo, index) => {
        photo.style.cursor = "zoom-in";
        photo.addEventListener("click", () => {
            ouvrirLightbox(index, photo);
        });
    });

    btnFermer.addEventListener("click", fermerLightbox);
    btnPrec.addEventListener("click", () => afficherPhoto(indexActuel - 1));
    btnSuiv.addEventListener("click", () => afficherPhoto(indexActuel + 1));

    modale.addEventListener("click", (event) => {
        if (event.target === modale) {
            fermerLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (modale.hidden) return;

        if (event.key === "Escape") {
            fermerLightbox();
        } else if (event.key === "ArrowLeft") {
            afficherPhoto(indexActuel - 1);
        } else if (event.key === "ArrowRight") {
            afficherPhoto(indexActuel + 1);
        }
    });
});