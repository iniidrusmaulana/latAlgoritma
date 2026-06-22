let total = parseInt(process.argv[2]);
let diskon = 0;

if (total > 100000) {
    diskon = total * 0.1; 
}

let akhir = total - diskon;

console.log("Diskon: " + diskon);
console.log("Total Bayar: " + akhir);