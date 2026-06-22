let tgiBadan = parseFloat(process.argv[2]);

let hitungAwal = tgiBadan - 100;
let potonganDiskon = 0.1 * hitungAwal;
let bbIdeal = hitungAwal - potonganDiskon;

console.log("Tinggi:", tgiBadan, "cm");
console.log("Berat Badan Ideal:", bbIdeal, "kg");