# Lab 4 : Signals, Gestion de l'état réactif et Cycle de vie des composants avec Angular

## Objectif

Manipuler signal(), computed() et effect(), gestion d'état réactive et cycle de vie.

## Ce que montre le lab

- `StudentService` réactif : `signal()`, `asReadonly()`
- `computed()` : total, moyenne, admis, étudiants filtrés
- Mise à jour de l'état avec `update()` (ajout / suppression)
- Consommation des signals dans le composant et le template

## Lancer le projet

```
cd lab04
npm install
npx ng serve      # http://localhost:4200
npx ng build      # build de production -> dist/lab04
npx ng test --watch=false
```

## Ajout d'un étudiant — mise à jour réactive de l'état
![Ajout d'un étudiant — mise à jour réactive de l'état](screens/01-formulaire-ajout.png)

## Statistiques via computed() — total, moyenne, admis
![Statistiques via computed() — total, moyenne, admis](screens/02-computed-statistiques.png)

## Tableau de bord — signals du StudentService
![Tableau de bord — signals du StudentService](screens/03-tableau-de-bord-signals.png)
