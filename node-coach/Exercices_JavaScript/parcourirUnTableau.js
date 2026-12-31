//Exercice 21 : Renvoie la somme de tous les nombres du tableau.

const somme = (nums) => {
  let sommeNums = 0;
  nums.forEach((num) => {
    sommeNums += num;
  });
  return sommeNums
};

console.log(somme([1, 2, 3]));
console.log(somme([10, -4]));
console.log(somme([]));

//Exercice 22 : Renvoie la moyenne des notes. Si le tableau est vide, renvoie 0.

const moyenne = (notes) => {
  if (notes.length === 0) {
  return 0;
  }

  let sommeMoyenne = 0;
  notes.forEach((note) => {
    sommeMoyenne += note / notes.length;
  });
  return sommeMoyenne;
};

console.log(moyenne([10, 14]));
console.log(moyenne([8, 12, 16]));
console.log(moyenne([]));

//Exercice 23 : Renvoie le plus grand nombre du tableau, sans Math.max. Attention aux nombres négatifs.

const maximum = (nums) => {

  let max = nums[0];
  nums.forEach((num) => {
    if (num > max) {
      max = num;
    }
  })
  return max;
};

console.log(maximum([3, 9, 2]));
console.log(maximum([-7, -2, -5]));

//Exercice 24 : Renvoie le nombre de fois où valeur apparaît dans le tableau.

const compterValeur = (nums, valeur) => {
  let sommeValeur = 0;
  nums.forEach((num) => {
    if (num === valeur) {
      sommeValeur += 1;
    }
  })
  return sommeValeur;
};

console.log(compterValeur([1, 2, 1, 1], 1));
console.log(compterValeur([4, 5], 9));
console.log(compterValeur([4, 4, 5], 4));

//Exercice 25 : Renvoie un nouveau tableau qui contient seulement les nombres pairs.

const garderPairs = (nums) => {
  const pairs = nums.filter((num) =>
    num % 2 === 0);
  return pairs;
};

console.log(garderPairs([1, 2, 3, 4]));
console.log(garderPairs([1, 3]))

const garderPairs2 = (nums) => {
  const pairsNums = [];
  nums.forEach((num) => {
    if (num % 2 === 0) {
      pairsNums.push(num);
    }
  });
  return pairsNums;
}

console.log(garderPairs([4, 8, 11, 12]));
console.log(garderPairs([1, 3]));

//Exercice 26 : Renvoie l'index de la première apparition de valeur, ou -1 si elle est absente. Sans indexOf.

const position = (nums, valeur) => {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === valeur) {
      return i;
    }
  }
  return -1;
};

console.log(position([5, 8, 3], 8));
console.log(position([7, 7], 7));
console.log(position([5, 8, 3], 4));