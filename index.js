import message, { PI, carre } from "./mathUtils.js";

//Exercice 1 – var, let, const

var x=5
let y =10
const z=15


x=50
y=100
//z=150 // Erreur .
 
//var et let peuvent être réassignés.
//const crée une constante, donc sa valeur ne peut pas changer.

//Exercice 2 – Portée des variables

function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
  //console.log(b); // Pourquoi erreur ?
}
testScope();
// var a une portée fonctionnelle  visible partout dans la fonction.
// let et const ont une portée bloc  visibles seulement entre { }


function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Ali"));
console.log(sayHelloArrow("Sara"));

//les fonctions fléchées ont une syntaxe plus concise.

const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
   // console.log("Bonjour " + this.name);
  },
};

person.sayHello();      // Bonjour Sara
person.sayHelloArrow(); // Bonjour undefined
//this dans une fonction classique fait référence à l’objet person
// Dans les fonctions fléchées, 'this' ne fait pas référence à l'objet appelant
//this dans une fonction fléchée  hérite du this global (ici, undefined)


//Import / Export de modules



message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

//Exercice 5 – Manipulation de base

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits); // ["pomme", "banane", "orange"]


//Exercice 6 – map, filter, reduce

const nums = [1, 2, 3, 4, 5];

console.log(nums.map(n => n * 2));       // [2, 4, 6, 8, 10]
console.log(nums.filter(n => n % 2 === 0)); // [2, 4]
console.log(nums.reduce((sum, n) => sum + n, 0)); // 15
//map crée un nouveau tableau en appliquant une fonction à chaque élément.
//filter crée un nouveau tableau avec les éléments qui passent un test.
//reduce réduit le tableau à une seule valeur en appliquant une fonction cumulativement.




//Exercice 7 – find, some, every

console.log(nums.find(n => n > 3));  // 4
console.log(nums.some(n => n < 0));  // false
console.log(nums.every(n => n > 0)); // true

//Exercice 8 – Objets et déstructuration

const user = { id: 1, name: "Ali", city: "Rabat" };

const { name, city } = user;
console.log(`${name} habite à ${city}`);

const { name: fullName, ...rest } = user;
console.log(fullName); // Ali
console.log(rest);     // { id: 1, city: "Rabat" }
//La déstructuration permet d’extraire des valeurs d’objets ou de tableaux dans des variables distinctes.


//Exercice 9 – Promise simple
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));
//Les Promises permettent de gérer des opérations asynchrones en JavaScript.

//Exercice 10 – Async/Await
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

//Async/Await est une syntaxe plus lisible pour travailler avec des Promises et des opérations asynchrones.


//Exercice 11 – Template literals
const name1 = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name1}, il est ${hour}h`);
//Les template literals permettent d’insérer des expressions dans des chaînes de caractères en utilisant la syntaxe `${}`.


//Exercice 12 – Spread / Rest

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2); // [1, 2, 3, 4]

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10


//Exercice 13 – Optional chaining & Nullish coalescing
const settings = { theme: null };
console.log(settings.theme ?? "light"); // light

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined
//Optional chaining permet d’accéder en toute sécurité aux propriétés imbriquées.
//Nullish coalescing fournit une valeur par défaut si l’opérande de gauche est null ou undefined.



//Gestion des produits

const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);
const total = valides.reduce((s, p) => s + p.prix, 0);

console.log("Produits valides :", valides);
console.log("Total :", total, "DH");

/*
Résultat attendu :

Produits valides : Lait, Jus

Total : 18 DH
*/







