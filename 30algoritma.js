let bbAsli = parseFloat(process.argv[2]);
let tbAsli = parseFloat(process.argv[3]);

let bbIdeal = (tbAsli - 100) - (0.1 * (tbAsli - 100));
let selisih = bbAsli - bbIdeal;

if (selisih < 0) {
    selisih = -selisih;
}

if (selisih <= 2) {
    console.log("ideal");
} else {
    console.log("tidak ideal");
}