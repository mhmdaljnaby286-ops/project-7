let text = " Hello World ";

console.log(text.length);
console.log(text.trim());
console.log(text.toUpperCase());
console.log(text.includes("World"));

let arr = [1, 2, 3, 4];
console.log(arr.length);
console.log(arr.push(5));   
console.log(arr);
console.log(arr.includes(3));

let num = 10.456;
console.log(num.toFixed(2));
console.log(num.toString());

let user = { name: "Ali", age: 20 };
console.log(Object.keys(user));
console.log(Object.values(user));
console.log(user.hasOwnProperty("name"));

let flag = true;
console.log(flag.toString());
console.log(flag.valueOf());
