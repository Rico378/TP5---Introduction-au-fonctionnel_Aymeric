// TP - Introduction au fonctionnel
// Solutions pour les exercices demandés. Exécuter `npm run start` pour voir les résultats.

// -----------------------------
// Partie 1 — Fonctions pures et effets de bord
// -----------------------------
let counter = 0;

// Fonction pure : prévisible, dépend uniquement de ses arguments
function add(a: number, b: number): number {
  return a + b;
}

// Fonction impure : modifie une variable externe (effet de bord)
function increment(): number {
  counter++;
  return counter;
}

console.log("--- Partie 1 — Fonctions pures et effets de bord ---");
console.log("add(2,3)", add(2, 3), "(deux appels identiques donnent les mêmes résultats)");
console.log("increment() appels successifs:", increment(), increment(), increment());

// -----------------------------
// Partie 2 — Immutabilité
// -----------------------------
const student = { name: "Léo", grade: 14 };

function updateGrade(student: { name: string; grade: number }, newGrade: number) {
  // retourne un NOUVEL objet sans muter l'original
  return { ...student, grade: newGrade };
}

const updatedStudent = updateGrade(student, 18);
console.log("--- Partie 2 — Immutabilité ---");
console.log("Original student:", student);
console.log("Updated student:", updatedStudent);

// -----------------------------
// Partie 3 — Fonctions d'ordre supérieur
// -----------------------------
function applyNTimes(f: (x: number) => number, n: number, x: number): number {
  let result = x;
  for (let i = 0; i < n; i++) {
    result = f(result);
  }
  return result;
}

const double = (x: number) => x * 2;
console.log("--- Partie 3 — applyNTimes ---");
console.log("applyNTimes(double, 3, 1)", applyNTimes(double, 3, 1)); // 8

// -----------------------------
// Partie 4 — map, filter, reduce
// -----------------------------
const numbers = [1, 2, 3, 4, 5, 6];

// Exercice 4.1 — une seule ligne: filtrer pairs, multiplier par 2, somme
const sumOfDoubles = numbers
  .filter((n) => n % 2 === 0)
  .map((n) => n * 2)
  .reduce((acc, n) => acc + n, 0);

console.log("--- Partie 4 — map/filter/reduce ---");
console.log("Sum of doubles of even numbers:", sumOfDoubles); // attendu: 24

// Exercice 4.2 — sum, average, product (pures, sans for)
const sum = (arr: number[]) => arr.reduce((acc, n) => acc + n, 0);
const average = (arr: number[]) => (arr.length === 0 ? 0 : sum(arr) / arr.length);
const product = (arr: number[]) => arr.reduce((acc, n) => acc * n, 1);

console.log("sum(numbers):", sum(numbers));
console.log("average(numbers):", average(numbers));
console.log("product(numbers):", product(numbers));

// -----------------------------
// Partie 5 — Autres fonctions de liste
// -----------------------------
const users = [
  { name: "Alice", age: 25 },
  { name: "Bob", age: 15 },
  { name: "Charlie", age: 30 },
  { name: "Diana", age: 17 },
];

console.log("--- Partie 5 — listes ---");
// 5.1 find premier majeur
console.log("First adult:", users.find((u) => u.age >= 18));

// 5.2 some / every
console.log("Has at least one minor:", users.some((u) => u.age < 18));
console.log("All users older than 10:", users.every((u) => u.age > 10));

// 5.3 includes
const names = users.map((u) => u.name);
console.log("names:", names);
console.log('Includes "Alice":', names.includes("Alice"));
console.log('Includes "Eve":', names.includes("Eve"));

// 5.4 flatMap pour hobbies
const usersWithHobbies = [
  { name: "Alice", hobbies: ["climbing", "yoga"] },
  { name: "Bob", hobbies: ["gaming"] },
  { name: "Charlie", hobbies: ["reading", "hiking"] },
];
const allHobbies = usersWithHobbies.flatMap((u) => u.hobbies);
console.log("All hobbies (flat):", allHobbies);

// 5.5 sort et slice sans muter
const sortedByAge = [...users].sort((a, b) => a.age - b.age);
console.log("Two youngest (without mutating original):", sortedByAge.slice(0, 2));

// -----------------------------
// Partie bonus - cas concret
// -----------------------------
type User = { name: string; age: number; country: string };
const data: User[] = [
  { name: "Alice", age: 25, country: "France" },
  { name: "Bob", age: 15, country: "France" },
  { name: "Charlie", age: 30, country: "Spain" },
  { name: "Diana", age: 22, country: "France" },
];

const frenchAdults = data.filter((u) => u.age >= 18 && u.country === "France");
const frenchAdultNames = frenchAdults.map((u) => u.name);
const frenchAdultsSortedDesc = [...frenchAdults].sort((a, b) => b.age - a.age);
const averageAgeOfFrenchAdults =
  frenchAdults.length === 0
    ? 0
    : frenchAdults.reduce((acc, u) => acc + u.age, 0) / frenchAdults.length;

console.log("--- Bonus — adultes français ---");
console.log("Adults (France):", frenchAdults);
console.log("Names:", frenchAdultNames);
console.log("Sorted by age (desc):", frenchAdultsSortedDesc);
console.log("Average age:", averageAgeOfFrenchAdults);

// Fin du TP
