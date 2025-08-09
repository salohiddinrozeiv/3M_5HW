// задание 1

const multiply = (a, b) => {
  return a * b;
};

const multiplyResult = multiply(12, 3);
console.log(multiplyResult);

// задание 2
const name = "Islam";
const age = 12;

const nameFunc = (name, age) => {
  return `Меня зовут ${name} мне ${age} лет`;
};

const nameResultFunc = nameFunc(name, age);

console.log(nameResultFunc);

// задание 3

const user = {
  name: "ali",
  city: "Osh",
  age: 12,
};

const userFunc = (user) => {
  const { name, city, age } = user;
  return `Меня зовут ${name}, я из города ${city}, и мне ${age} лет`;
};

const userResultFunc = userFunc(user);
console.log(userResultFunc);

// задание 4

const arrOne = [1, 2, 3]; // camelCase 
const arrTwo = [4, 5, 6];

const sumFunc = (arrOne, arrTwo) => {
  return [...arrOne, ...arrTwo];
};

const sumResultFunc = sumFunc(arrOne, arrTwo);

console.log(sumResultFunc);

// задание 5

const name$Class = "MAN";

class Person { // PascalCase 
  constructor(name) {
    this.name = name;
  }

  seyHello() {
    return `Меня зовут ${this.name}`;
  }
}

const person = new Person(name$Class);
console.log(person.seyHello());

// задание 6

// Модули (export, import) нужны для рефакторинга, другими словами — для разделения кода по логике. Например, в одном файле находятся функции, которые отвечают за одно, а в другом — за другое.

// сделаю это так есть функция const test = (a, b) => return a + 5;
// и я сделаю так export const test = (a, b) => return a + 5; // таким образом я его экспортирую
// и в другом файле я ее получаю через импорт import { test } from '';
// я просто вызову test();


// задание 7

const greet = (surname = "Messi", name = "Leo") => {
  return `Hola, soy ${name} ${surname}`;
};

const greetResult = greet();
console.log(greetResult);




