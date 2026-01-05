// 1.Task: Array Filtering and Mapping

// 
const people = [
  { name: "Rahim", age: 25, gender: "male" },
  { name: "Karima", age: 22, gender: "female" },
  { name: "Jamal", age: 30, gender: "male" }
];

const printMale = (arr) => {
const  man = arr .filter(person => person.gender !== "female")
const result = man.map((person) => person.name);
return result;
};

// console.log(printMale(people))


// 2.Task: Object Manipulation

const books = [
  { title: "GOT", author: "Mehedi", year: 2020 },
  { title: "HOD", author: "Shanto", year: 2022 },
];

const getBookTitle = (arr) => {
  return arr.map((book) => book.title);
};

// console.log(getBookTitle(books));

// 3.Task: Function Composition
const square = (num) => num * num
const double = (num) => num * 2
const addFive = (num) => num + 5;

 const composed= (num) => addFive(double(square(num)));

// console.log(composed(3));


// 4.Task: Sorting Objects
const cars = [
  { make: "Toyota", model: "Corolla", year: 2018 },
  { make: "Honda", model: "Civic", year: 2015 },
  { make: "BMW", model: "X5", year: 2020 }
];

const sortCarsbyYear = (arr) => {
  return arr.sort((a, b) => a.year - b.year);
};

// console.log(sortCarsbyYear(cars));

// 5.Task: Find and Modify

const persons = [
  { name: "Rahim", age: 25 },
  { name: "Karim", age: 30 }
];

const updateAge = (arr, name, age) => {
  const res = arr.map(person =>
    person.name === name ? { ...person, age: age } : person
  );
  return res
};

// console.log(updateAge(persons, "Rahim", 26))

// 6.Task: Array Reduction
const num = [1, 2, 3, 4, 5, 6];

const sumEvenNumbers = (arr) => {
  return arr.reduce((sum, num) => {
    return num % 2 === 0 ? sum + num : sum;
  }, 0);
};

// console.log(sumEvenNumbers(num));

// 7.Task: Unique Values (8)
const nums = [1, 2, 2, 3, 4, 4, 5];

const getUniqueNumber = (arr) => {
  return [...new Set(arr)];
};

console.log(getUniqueNumber(nums));