let jarakCm = parseInt(process.argv[2]);

let lapKilo = Math.floor(jarakCm / 100000);
let sisaJarak = jarakCm % 100000;

let lapMeter = Math.floor(sisaJarak / 100);
let sisaSenti = sisaJarak % 100;

console.log("Hasil Konversi:");
console.log(lapKilo + " km + " + lapMeter + " m + " + sisaSenti + " cm");