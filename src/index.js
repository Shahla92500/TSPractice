let grade = "B";
let isStudent = true;
let age = 10;
if (age >= 18) {
    console.log('you are adult');
}
else {
    console.log('child');
}
if (grade === "A") {
    console.log("excelent");
}
else if (grade === "B") {
    console.log("good");
}
else {
    console.log("try more");
}
if (isStudent) {
    console.log("Welcome back");
}
else {
    console.log("go to check at office");
}
// arrays
console.log("\n=========Arrays and loops=========");
let numbers = [];
for (let i = 1; i <= 5; i++) {
    numbers.push(i);
}
console.log(numbers);
let double = [];
for (let num of numbers) {
    double.push(num * 2);
}
console.log(double);
console.log("\n=========functions=========");
function add(a, b) {
    return a + b;
}
console.log(add(3, 4));
function great(name) {
    return `Hello, ${name}`;
}
console.log(great("Shahla"));
function isEven(num) {
    return num % 2 === 0;
}
console.log("is ten even?", (isEven(10)));
console.log("is ten even?", (isEven(7)));
console.log("\n=========Objects=========");
const user1 = { id: 1, username: "Milou", email: "milou@gmail.com" };
console.log(user1);
function greeting(name, title) {
    if (title) {
        return `Hello, ${name} , ${title}`;
    }
    else {
        return `hello, ${name}`;
    }
}
console.log(greeting("milou", "shahla"));
console.log(greeting("milou"));
export {};
//# sourceMappingURL=index.js.map