# Explorateur de profils GitHub

## Présentation

Application web permettant de rechercher des profils GitHub et de consulter leurs informations publiques ainsi que leurs dépôts.

## Fonctionnalités

- Recherche d'un utilisateur GitHub par son nom d'utilisateur.
- Affichage des informations du profil : avatar, nom, pseudo, biographie et localisation.
- Affichage des statistiques : dépôts publics, abonnés et abonnements.
- Consultation des dépôts publics d'un utilisateur.
- Tri des dépôts par nombre d'étoiles, date de mise à jour ou nom.
- Accès direct aux profils et dépôts sur GitHub.
- Historique des cinq dernières recherches.
- Sauvegarde de l'historique dans le localStorage.
- Gestion des erreurs : utilisateur introuvable, limite de requêtes et problèmes de connexion.
- Interface responsive et accessible.

## Technologies utilisées

- JavaScript
- HTML5
- CSS3
- Vite
- API REST GitHub
- Git et GitHub

## Installation

Cloner le dépôt :

```bash
git clone https://github.com/florian-broudoux/explorateur-github.git
cd explorateur-github
npm install
npm run dev
```

L'application est ensuite accessible à l'adresse indiquée par Vite dans le terminal.

## Commandes disponibles

| Commande | Description |
| ---------------- | -------------------------------------- |
| npm run dev | Démarrer le serveur de développement |
| npm run build | Générer la version de production |
| npm run preview | Prévisualiser la version de production |

## Mode démonstration

L'application dispose d'un mode démonstration permettant de tester son fonctionnement sans effectuer de requêtes auprès de l'API GitHub.

Pour activer ou désactiver ce mode, ouvrir le fichier `src/api.js` et modifier la constante `MODE_DEMO` :

```javascript
const MODE_DEMO = true;
```

- `true` : active le mode démonstration. Seul l'utilisateur `octocat` est disponible, avec des données stockées localement dans le dossier `donnees`.
- `false` : désactive le mode démonstration et utilise directement l'API REST GitHub pour rechercher les profils et leurs dépôts publics.

En mode réel, l'API GitHub impose une limite de 60 requêtes par heure pour les requêtes non authentifiées.

## Gestion des données

Les données des profils et des dépôts sont récupérées depuis l'API REST GitHub ou depuis les fichiers JSON locaux en mode démonstration.

L'historique des recherches est enregistré dans le `localStorage` du navigateur. Il conserve les cinq dernières recherches et reste disponible après actualisation de la page.

Aucune base de données n'est utilisée.

## Notions JavaScript mises en pratique

- Manipulation du DOM.
- Sélection et création d'éléments HTML.
- Gestion des événements.
- Fonctions et modules JavaScript.
- Import et export de fonctions.
- Tableaux et méthodes (`map`, `filter`, `sort`, `forEach`).
- Déstructuration des objets et des tableaux.
- Opérateurs de décomposition et valeurs par défaut.
- Fonctions asynchrones (`async` / `await`).
- Requêtes HTTP avec `fetch`.
- Gestion des erreurs avec `try` / `catch`.
- Manipulation du JSON.
- Utilisation du `localStorage`.
