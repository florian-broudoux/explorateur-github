const CLE_STOCKAGE = "historique-explorateur-github";

export function sauvegarderHistorique(liste) {
    localStorage.setItem(CLE_STOCKAGE, JSON.stringify(liste));
}

export function chargerHistorique() {
    try {
        const texte = localStorage.getItem(CLE_STOCKAGE);
        return texte ? JSON.parse(texte) : [];
    } catch {
        return [];
    }
}

export function ajouterAHistorique(liste, pseudo) {
    const autres = liste.filter((element) => element.toLowerCase() !== pseudo.toLowerCase());
    return [pseudo, ...autres].slice(0, 5);
}
