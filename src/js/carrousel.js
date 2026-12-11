/*
 * Pages concernées : index.html
 * Interaction : carrousel accessible des prochains ateliers avec boutons
 * Précédent et Suivant et indicateur de position (R112).
 */

document.addEventListener("DOMContentLoaded", () => {
    const sectionAteliers = document.querySelector(".ateliers");
    const conteneurCartes = sectionAteliers
        ? sectionAteliers.querySelector(".cartes-ateliers")
        : null;

    if (!sectionAteliers || !conteneurCartes) return;

    const cartes = Array.from(conteneurCartes.querySelectorAll(".carte-atelier"));
    if (cartes.length <= 1) return;

    let indexActuel = 0;

    // Création des contrôles Précédent / Suivant
    const controles = document.createElement("div");
    controles.className = "carrousel-controles";
    controles.innerHTML = `
        <button type="button" class="carrousel-btn carrousel-btn--prec" aria-label="Atelier précédent">Précédent</button>
        <span class="carrousel-compteur" aria-live="polite">1 / ${cartes.length}</span>
        <button type="button" class="carrousel-btn carrousel-btn--suiv" aria-label="Atelier suivant">Suivant</button>
    `;

    conteneurCartes.insertAdjacentElement("afterend", controles);

    const btnPrec = controles.querySelector(".carrousel-btn--prec");
    const btnSuiv = controles.querySelector(".carrousel-btn--suiv");
    const compteur = controles.querySelector(".carrousel-compteur");

    const mettreAJourCarrousel = () => {
        const estMobile = window.innerWidth <= 768;

        cartes.forEach((carte, index) => {
            if (!estMobile) {
                carte.hidden = false;
            } else {
                carte.hidden = index !== indexActuel;
            }
        });

        compteur.textContent = `${indexActuel + 1} / ${cartes.length}`;
    };

    btnPrec.addEventListener("click", () => {
        indexActuel = (indexActuel - 1 + cartes.length) % cartes.length;
        mettreAJourCarrousel();
    });

    btnSuiv.addEventListener("click", () => {
        indexActuel = (indexActuel + 1) % cartes.length;
        mettreAJourCarrousel();
    });

    window.addEventListener("resize", mettreAJourCarrousel);
    mettreAJourCarrousel();
});