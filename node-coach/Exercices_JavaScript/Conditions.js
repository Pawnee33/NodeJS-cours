//Exercice 1 : Renvoie "majeur" si l'âge est de 18 ans ou plus, sinon "mineur".
const statut = (age) => {
  if (age >= 18) {
    return "majeur";
  }
  return "mineur";
};

console.log(statut(20));
console.log(statut(16));

//Exercice 2 : Renvoie "pair" ou "impair" selon le nombre reçu.

const pairImpair = (n) => {

  if (n % 2 === 0) {
    return "pair";
  }
  return "impair";
};

console.log(pairImpair(32));
console.log(pairImpair(35));

//Exercice 3 : Renvoie "positif", "négatif" ou "nul".

const signe = (n) => {
  if (n > 0) {
    return "positif";
  } else if (n < 0) {
    return "négatif";
  }
  return "nul";
};

console.log(signe(35));
console.log(signe(-35));
console.log(signe(0));

//Exercice 4 : Renvoie le plus grand des deux nombres, sans utiliser Math.max.

const plusGrand = (a, b) => {
  if (a < b) {
    return b;
  }
  return a;
};

console.log(plusGrand(1, 8));
console.log(plusGrand(40, 5));
console.log(plusGrand(1, 1));

//Exercice 5 : Même exercice avec trois nombres, toujours sans Math.max.

const maxTrois = (a, b, c) => {
  if (a >= b && a >= c ) {
    return a;
  } else if (b > a && b > c) {
    return b;
  }
  return c;
};

console.log(maxTrois(1, 8, 5));
console.log(maxTrois(40, 5, 99));
console.log(maxTrois(-5, -1, -8));
console.log(maxTrois(5, 5, 1));

//Exercice 6 : À partir de 16 : "très bien". À partir de 14 : "bien". À partir de 12 : "assez bien". À partir de
//10 : "admis". En dessous : "refusé".

const mention = (note) => {
  if (note >= 16) {
    return "très bien";
  } else if (note >= 14) {
    return "bien";
  } else if (note >= 12) {
    return "assez bien";
  } else if (note >= 10) {
    return "admis";
  }
  return "refusé";
};

console.log(mention(17));
console.log(mention(15.5));
console.log(mention(14));
console.log(mention(11));
console.log(mention(7));


//Exercice 7 : Moins de 4 ans : 0 €. De 4 à 17 ans : 6 €. De 18 à 64 ans : 10 €. À partir de 65 ans : 7 €. Renvoie le prix.

const prixBillet = (age) => {
  if (age < 4) {
    return 0;
  } else if (age <= 17) {
    return 6;
  } else if (age <= 64) {
    return 10;
  }
  return 7;
};

console.log(prixBillet(3) + " euros");
console.log(prixBillet(17) + " euros");
console.log(prixBillet(40) + " euros");
console.log(prixBillet(65) + " euros");

//Exercice 8 : Renvoie true seulement si l'utilisateur est inscrit et n'est pas banni.

const peutSeConnecter = (inscrit, banni) => {
  return inscrit && !banni;
};

console.log(peutSeConnecter(true, false));
console.log(peutSeConnecter(true, true));
console.log(peutSeConnecter(false, false));

//Exercice 9 : Une année est bissextile si elle est divisible par 4 mais pas par 100, ou si elle est divisible par 400. Renvoie true ou false.

const estBissextile = (annee) => {
  return (annee % 4 == 0 && annee % 100 !== 0) || annee % 400 == 0;
};

console.log(estBissextile(2024));
console.log(estBissextile(2023));
console.log(estBissextile(1900));
console.log(estBissextile(2000));

//Exercice 10 : Selon l'opérateur ("+", "-", "*" ou "/"), renvoie le résultat du calcul. Si on divise par 0, renvoie "impossible".

const calculer = (a, op, b) => {
  if (b === 0 && op === "/") {
    return "impossible";
  } else if (op === "+") {
    return a + b;
  } else if (op === "-") {
    return a - b;
  } else if (op === "*") {
    return a * b;
  } else if (op === "/") {
    return a / b;
  }
};

console.log(calculer(4, "+", 3));
console.log(calculer(4, "*", 3));
console.log(calculer(9, "/", 2));
console.log(calculer(7, "-", 3));
console.log(calculer(7, "/", 0));
