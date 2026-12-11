/*
 * Pages concernées : ateliers.html
 * Interaction : filtrage des ateliers par niveau, mois et recherche texte (?q=...)
 * depuis le formulaire de la page ou la recherche de la page 404.
 */

document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".filtres-ateliers form");
    const cartes = Array.from(document.querySelectorAll(".cartes-ateliers .carte-atelier"));
    const compteur = document.querySelector(".compteur-ateliers");

    if (!form || cartes.length === 0) return;

    const normaliser = (texte) =>
        texte
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

    const params = new URLSearchParams(window.location.search);
    const requeteRecherche = normaliser(params.get("q") || "").trim();

    const appliquerFiltres = () => {
        const niveauChoisi = form.querySelector('input[name="niveau"]:checked')?.value || "tous";
        const moisChoisi = form.querySelector('input[name="mois"]:checked')?.value || "janvier";

        let visibles = 0;

        cartes.forEach((carte) => {
            const texteCarte = normaliser(carte.textContent);
            const niveauCarte = normaliser(carte.querySelector("p")?.textContent || "");

            const okMois = moisChoisi === "janvier";
            const okNiveau =
                niveauChoisi === "tous" ||
                niveauCarte.includes("tous niveaux") ||
                niveauCarte.includes(niveauChoisi);
            const okRecherche = !requeteRecherche || texteCarte.includes(requeteRecherche);

            const afficher = okMois && okNiveau && okRecherche;
            carte.hidden = !afficher;
            if (afficher) visibles++;
        });

        if (compteur) {
            const libelleMois = moisChoisi === "janvier" ? "janvier" : "février";
            compteur.textContent = `${visibles} atelier${visibles > 1 ? "s" : ""} en ${libelleMois}`;
        }
    };

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        appliquerFiltres();
    });

    form.addEventListener("change", appliquerFiltres);
    appliquerFiltres();
});