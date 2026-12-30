//Exercice 11 : Affiche tous les nombres de 1 à n avec console.log, un par ligne.

const compter = (n) => {
  let texte = "";
  for (let i = 1; i <= n; i++) {
    texte += i + " ";
  }
  console.log(texte);
};

compter(4);

//Exercice 12 : Affiche les nombres de n à 1, puis "Décollage !".

const decollage = (n) => {
  let texte = "";
  for (let i = n; i >= 1; i--) {
    texte += i + " ";
  }
  console.log(texte + "Décollage !");
};

decollage(4);

//Exercice 13 : Affiche la table du nombre reçu, de 1 à 10, sous la forme "7 x 1 = 7"

const table = (n) => {
  let ligne = "";
  for (let i = 1; i <= 10; i++) {
    ligne += `${n} x ${i} = ${n * i}, `;
  }
  console.log(ligne);
};

table(7);

//Exercice 14 : Renvoie la somme de tous les nombres de 1 à n

const sommeJusqua = (n) => {
  let somme = 0;
  for (let i = 1; i <= n; i++) {
    somme += i;
  }
  return somme;
};

console.log(`${sommeJusqua(3)}, ${sommeJusqua(10)}, ${sommeJusqua(100)}`);

//Exercice 15 : Renvoie la somme des nombres pairs de 1 à n

const sommePairs = (n) => {
  let somme = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      somme += i;
    }
  }
  return somme;
};

console.log(`${sommePairs(6)}, ${sommePairs(7)}, ${sommePairs(1)}`);

//Exercice 16 : La factorielle de 5 vaut 5 x 4 x 3 x 2 x 1. Renvoie la factorielle de n. Celle de 0 vaut 1.

const factorielle = (n) => {
  let somme = 1;
  for (let i = 1; i <= n; i++) {
    somme *= i;
  }
  return somme;
};

console.log(`${factorielle(5)}, ${factorielle(3)}, ${factorielle(0)}`);

//Exercice 17 : Renvoie base multipliée par elle-même exposant fois, sans utiliser ** ni Math.pow.

const puissance = (base, exposant) => {
    let somme = 1;
  for (let i = 0; i < exposant; i++) {
    somme *= base;
  }
  return somme;
};

console.log(`${puissance(2, 3)}, ${puissance(5, 2)}, ${puissance(9, 0)}`);

//Exercice 18 : Affiche les nombres de 1 à n. Remplace les multiples de 3 par "Fizz", ceux de 5 par "Buzz", et ceux de 3 et 5 à la fois par "FizzBuzz".

const fizzBuzz = (n) => {
  let ligne = "";
  for (let i = 1; i <= n; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      ligne += "FizzBuzz, ";
    } else if (i % 3 === 0) {
      ligne += "Fizz, ";
    } else if (i % 5 === 0) {
      ligne += "Buzz, ";
    } else {
      ligne += i + ", ";
    }
  }
  console.log(ligne.slice(0, -2));
}

fizzBuzz(15);

//Exercice 19 : Tu as 0 € et tu mets de côté parMois euros chaque mois. Avec une boucle while, renvoie le nombre de mois nécessaires pour atteindre l'objectif

const nombreDeMois = (objectif, parMois) => {
  let argents = 0;
  let mois = 0;

  while (argents < objectif) {
    argents += parMois;
    mois += 1;
  }
  return mois;
};

console.log(nombreDeMois(100, 25));
console.log(nombreDeMois(100, 30));
console.log(nombreDeMois(0, 10));

//Exercice 20 : Renvoie la somme des chiffres d'un nombre positif, sans le transformer en texte. Outils : % 10 et Math.floor.

const sommeChiffres = (n) => {
  let somme = 0;
  while (n > 0) {
    somme += n % 10;
    n = Math.floor(n/10);
  }
  return somme;
};

console.log(sommeChiffres(123));
