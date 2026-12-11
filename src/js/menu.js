/*
 * Pages concernées : index.html, ateliers.html, atelier-crevaison.html,
 * atelier-freins.html, association.html, contact.html, mentions-legales.html, 404.html
 * Interaction : menu de navigation rétractable accessible (mobile),
 * avec gestion de aria-expanded, verrouillage du défilement et touche Échap.
 */

document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    const nav = header ? header.querySelector("nav") : null;

    if (!header || !nav) return;

    const boutonMenu = document.createElement("button");
    boutonMenu.type = "button";
    boutonMenu.className = "menu-toggle";
    boutonMenu.setAttribute("aria-expanded", "false");
    boutonMenu.setAttribute("aria-label", "Ouvrir le menu de navigation");
    boutonMenu.textContent = "Menu";

    header.insertBefore(boutonMenu, nav);

    const fermerMenu = (rendreFocus = false) => {
        nav.classList.remove("is-open");
        boutonMenu.setAttribute("aria-expanded", "false");
        boutonMenu.setAttribute("aria-label", "Ouvrir le menu de navigation");
        boutonMenu.textContent = "Menu";
        document.body.classList.remove("menu-ouvert");

        if (rendreFocus) {
            boutonMenu.focus();
        }
    };

    const ouvrirMenu = () => {
        nav.classList.add("is-open");
        boutonMenu.setAttribute("aria-expanded", "true");
        boutonMenu.setAttribute("aria-label", "Fermer le menu de navigation");
        boutonMenu.textContent = "Fermer";
        document.body.classList.add("menu-ouvert");
    };

    boutonMenu.addEventListener("click", () => {
        const estOuvert = boutonMenu.getAttribute("aria-expanded") === "true";
        if (estOuvert) {
            fermerMenu(false);
        } else {
            ouvrirMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && nav.classList.contains("is-open")) {
            fermerMenu(true);
        }
    });

    nav.querySelectorAll("a").forEach((lien) => {
        lien.addEventListener("click", () => {
            fermerMenu(false);
        });
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768 && nav.classList.contains("is-open")) {
            fermerMenu(false);
        }
    });
});