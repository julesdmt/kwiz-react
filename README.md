# Mini Projet – Quiz multi-utilisateurs en temps réel

## Objectif
Réaliser la version multi-utilisateurs d'un jeu de quiz en temps réel.
La partie client utilise **React 19** (build tool: **Vite**) avec **Bootstrap** pour le layout.
La partie serveur utilise **Node.js** avec **Express** et **Socket.IO**.

## Développement

Le projet est organisé en monorepo avec un `package.json` à la racine :

```bash
# Installer les dépendances (racine, client, serveur)
npm run install-all

# Lancer le développement (client :3000 + serveur :8080)
npm run dev
```

## Structure du projet

```
├── client/              # React (Vite)
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx      # Point d'entrée, socket global
│   │   └── components/  # Composants à créer
│   └── vite.config.js   # Proxy socket.io → :8080
├── server/
│   ├── server.js        # Express + Socket.IO
│   └── kwiz_module/
│       ├── kwiz_module.js  # Logique métier (fourni)
│       └── questions.json  # Questions du quiz
└── package.json         # Scripts de développement
```

## Principe du jeu

L'application dispose de **3 vues** (gestion via React Router ou conditionnel) :

### 1. Accueil
- Saisie d'un **pseudo unique** (validation côté serveur)
- Compteur de joueurs connectés
- Table listant les pseudos des joueurs connectés
- Bouton **« Démarrer la partie »** → transition à la vue Quiz

### 2. Quiz
- Affichage des questions une par une (ou toutes visibles)
- Le joueur choisit une seule réponse par question
- **Avant de répondre à une question**, le joueur ne peux pas voir les réponses des autres joueurs
- **En temps réel** : le nombre de joueurs ayant choisi chaque option s'affiche dès que l'on réponds et si l'on modifie notre réponse
- **Quand TOUS les joueurs ont répondu** à une question :
  - La question devient **verrouillée** (non modifiable)
  - La **bonne réponse** est affichée
- **Quand TOUS les joueurs ont répondu à TOUTES les questions** :
  - Transition à la vue Résultats

![Quiz - 3 états](docs/images/page-jeu.png)



### 3. Résultats
- Table des scores (nombre de bonnes réponses par joueur)
- **Gagnant mis en évidence**

![Résultats](docs/images/page-score.png)

### Machine à états du jeu :
```
[WAITING] → (1+ joueur clique "start") → [PLAYING] → (tous répondu à toutes) → [FINISHED]
```

### Gestion des joueurs
- Il vous faut gérer l'ajout et le retrait de joueurs avant la partie.  Pendant la partie, on ne peut plus ajouter des joueurs et si un joueur quitte la partie il faut en tenir compte (nombre de réponses, fin du jeu etc..)


## Format des questions (questions.json)

```json
{
  "quiz": [
    {
      "id": "q1",
      "question": "Quelle est la capitale de la France ?",
      "options": ["Lyon", "Paris", "Marseille"],
      "correct": "Paris"
    }
  ]
}
```

> Le serveur est la **seule source de vérité** pour l'état du jeu.
> Les clients ne calculent pas les scores.

## Travail attendu

Vous devez utiliser les sources fournies et ajouter les fonctionnalités suivantes : 
-	Mettre en place les pages (utiliser react router)
-	Créer des composants React pour la saisie du nom, la table de joueurs et les questions ainsi que les compteurs de réponses.
-	Demander un pseudo (unique) au joueur
-	Afficher combien d’autres joueurs sont connectés dans un compteur et quels sont leurs pseudo dans une table.
-	Lancer la partie lorsqu’un des joueurs clique sur le bouton démarrer la partie.
-	Afficher leurs réponses aux différentes questions pour respecter le principe du jeu.
-	Calculer les scores et identifier le gagnant à la fin du jeu


### Ce qui est fourni :
- Structure Vite + React + Bootstrap (client)
- Serveur Express + Socket.io basique
- `kwiz_module` : fonctions pour questions, clients, réponses
- `questions.json` : données du quiz


## Évaluation

### Fonctionnalités /15
| Critère | Points |
|---------|--------|
| Pseudo unique + affichage | /2 |
| Compteur de joueurs connectés | /1 |
| Table des joueurs connectés | /2 |
| Lancement de la partie | /1 |
| Compteur de réponses temps réel | /4 |
| Affichage bonne réponse + verrouillage | /3 |
| Scores + gagnant en fin de partie | /2 |

### Qualité du code /8

| Niveau | Description |
|--------|-------------|
| **Excellent (7-8)** | Code clair, commenté. Architecture React propre (composants, hooks, state). Socket.IO bien organisé (événements nommés, payloads structurés, messages ciblés). Séparation claire logique métier / présentation. |
| **OK (4-6)** | Code fonctionnel et structuré. Quelques redondances. Socket correcte mais messages parfois diffusés à tous. Architecture acceptable. |
| **Insuffisant (0-3)** | Code non clair, non commenté. Architecture confuse. Gestion socket incohérente. Beaucoup de recalculs inutiles. |

### Améliorations bonus
| Amélioration | Points |
|-------------|--------|
| Animation du compteur de joueurs | +0.5 |
| Gif de victoire (API Giphy) | +0.5 |

## Conseils

1. **Commencez par le protocole socket** : définissez les événements avant de coder
2. **Le serveur est la source de vérité** : c'est lui qui calcule scores et verrouillages
3. **Utilisez `socket.id`** comme identifiant unique (fourni par Socket.IO)
4. **Pensez en états** : WAITING → PLAYING → FINISHED (une variable sur le serveur suffit)
5. **Testez avec 2+ navigateurs** pour valider la synchronisation



## Politique d'usage de l'IA et de l'assistance

### IA : Usage INTERDIT pour la production de code

L'usage de l'intelligence artificielle (ChatGPT, Copilot, Claude, etc.) pour générer du code est **strictement interdit**.

- Si une IA a été utilisée, vous devez **obligatoirement** fournir :
  - L'ensemble des **prompts** utilisés
  - **L'historique complet** de la conversation
- Les portions de code générées par IA seront **automatiquement penalisées** dans la note de qualité du code et/ou des fonctionnalités.

### Plagiat et aide externe

- Tout code copié d'une source externe (StackOverflow, GitHub, tutoriels...) doit être **explicitement cité** avec le lien vers la source.
- Vous devez **être en mesure d'expliquer chaque partie du code** que vous soumettez. Si j'ai un doute sur votre compréhension, un **entretien oral** sera organisé. En cas d'incapacité à justifier le code, la note sera **baissée en conséquence**.

### Ce que l'on attend de vous

> Vous pouvez chercher, lire de la documentation et comprendre des exemples existants. Mais **le code soumis doit être le vôtre**, et vous devez pouvoir l'expliquer, le modifier et le déboguer en entretien.

La notation porte sur **votre travail et votre compréhension**, pas sur la quantité de code produit.
