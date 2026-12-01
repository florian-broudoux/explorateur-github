// Mode démo pour ne pas atteindre la limite des requêtes
const MODE_DEMO = false;

// fonction commune pour lire du JSON
async function lireJSON(adresse) {
    let reponse;
    try {
        reponse = await fetch(adresse);
    } catch (erreur) {
        if (erreur instanceof TypeError) {
            throw new Error(
                "Impossible de joindre GitHub : vérifiez votre connexion Internet.",
            );
        }
        throw erreur;
    }
    if (!reponse.ok) {
        throw new Error(messageErreurHTTP(reponse));
    }
    return reponse.json();
}

// fonction qui charge les données dans le fichier donnees ou dans l'API
export function chargerProfil(pseudo) {
    if (MODE_DEMO) {
        if (pseudo === "octocat") {
            return lireJSON(`./donnees/octocat.json`);
        } else {
            throw new Error("Utilisateur introuvable");
        }
    }
    return lireJSON(
        `https://api.github.com/users/${encodeURIComponent(pseudo)}`,
    );
}
// Charge les depots dans le fichier donnees ou dans l'API
export function chargerDepots(pseudo) {
    if (MODE_DEMO) {
        if (pseudo === "octocat") {
            return lireJSON(`./donnees/octocat-repos.json`);
        } else {
            throw new Error("Utilisateur introuvable");
        }
    }
    return lireJSON(
        `https://api.github.com/users/${encodeURIComponent(pseudo)}/repos?per_page=100`,
    );
}

// Permet d'avoir l'heure à laquelle les requêtes ne sont plus bloqués
function heureDeDeblocage(reponse) {
    const reset = Number(reponse.headers.get("X-RateLimit-Reset"));
    if (!reset) {
        return null;
    }
    return new Date(reset * 1000).toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

// Permet de gerer differents messages d'erreurs
function messageErreurHTTP(reponse) {
    const statut = reponse.status;
    const limiteAtteinte = reponse.headers.get("X-RateLimit-Remaining") === "0";
    if ((statut === 403 || statut === 429) && limiteAtteinte) {
        const heure = heureDeDeblocage(reponse);
        const suite = heure
            ? ` Réessayez après ${heure}.`
            : " Réessayez dans une heure.";
        return `Limite de 60 requêtes par heure atteinte.${suite}`;
    }
    if (statut === 404) {
        return "Utilisateur introuvable...";
    }
    if (statut === 429) {
        return "Trop de requêtes en peu de temps";
    }
    if (statut >= 500) {
        return "GitHub est momentanément indisponible...";
    }
    return `Erreur ${statut}`;
}
