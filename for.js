
//LCM :
let a = 12;
let b = 18;

for (let i = 1; ; i++) {
    if (i % a == 0 && i % b == 0) {
        console.log("LCM =", i);
        break;
    }
}

//FIBONACCI:
let n = 10;
let a = 0;
let b = 1;

console.log(a);
console.log(b);

for (let i = 3; i <= n; i++) {
    let c = a + b;
    console.log(c);

    a = b;
    b = c;
}

//LARGEST
let arr = [10, 25, 8, 40, 15];

let max = arr[0];

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        max = arr[i];
    }
}

console.log(max);

// COUNT DIGIT
let num = 12345;
let count = 0;

for (; num > 0; ) {
    count++;
    num = Math.floor(num / 10);
}

console.log("Number of digits =", count);

//RIGHT TRIANGLE
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= i; j++) {
        row = row + "* ";
    }

    console.log(row);
}

//LEFT TRIANGLE
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 5 - i; j++) {
        row = row + "  ";
    }

    for (let j = 1; j <= i; j++) {
        row = row + "* ";
    }

    console.log(row);
}


//NORMAL TRIANGLE:
for (let i = 1; i <= 5; i++) {
    let row = "";

    for (let j = 1; j <= 5 - i; j++) {
        row = row + " ";
    }

    for (let j = 1; j <= i; j++) {
        row = row + "* ";
    }

    console.log(row);
}

//VOWLES:
let str = "Hello";
str = str.toLowerCase();

let count = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u") {
        count++;
    }
}

console.log(count);
//LOWER AND UPPER CASE:
let str = "HeLLo";
let upper = 0;
let lower = 0;

for (let i = 0; i < str.length; i++) {
    if (str[i] >= "A" && str[i] <= "Z") {
        upper++;
    } else if (str[i] >= "a" && str[i] <= "z") {
        lower++;
    }
}

console.log("Uppercase =", upper);
console.log("Lowercase =", lower);

// REVERSE STRING:
let str = "hello";
let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
    rev += str[i];
}

console.log(rev);