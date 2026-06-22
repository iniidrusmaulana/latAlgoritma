let cekAngka = parseInt(process.argv[2]);

if (cekAngka > 0) {
    console.log("Hasil: Positif");
} else if (cekAngka < 0) {
    console.log("Hasil: Negatif");
} else {
    console.log("Hasil: Nol");
}