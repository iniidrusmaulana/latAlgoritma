let duitSaku = parseInt(process.argv[2]);

let lembarSeribu = Math.floor(duitSaku / 1000);
let sisaDuit = duitSaku % 1000;

let kepingGopek = Math.floor(sisaDuit / 500);
sisaDuit %= 500;

let kepingPeratus = Math.floor(sisaDuit / 100);
sisaDuit %= 100;

let kepingSeceng = Math.floor(sisaDuit / 50);
sisaDuit %= 50;

let kepingTerakhir = Math.floor(sisaDuit / 25);

console.log("Input Uang: Rp" + duitSaku);
console.log("Rp1000 =", lembarSeribu, "buah");
console.log("Rp500  =", kepingGopek, "buah");
console.log("Rp100  =", kepingPeratus, "buah");
console.log("Rp50   =", kepingSeceng, "buah");
console.log("Rp25   =", kepingTerakhir, "buah");