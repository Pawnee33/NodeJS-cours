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
