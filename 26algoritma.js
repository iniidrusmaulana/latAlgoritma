let inputChar = process.argv[2];

if (inputChar >= '0' && inputChar <= '9') {
    let hasilAngka = parseInt(inputChar);
    console.log("Hasil konversi:", hasilAngka);
} else {
    console.log("Hasil konversi:", -99);
}