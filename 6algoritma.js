let x = parseInt(process.argv[2]);
let y = parseInt(process.argv[3]);
let z = parseInt(process.argv[4]);

let temp = x;
x = y;
y = z;
z = temp;

console.log("Hasil tukar:");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);