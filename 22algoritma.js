let angka = parseInt(process.argv[2]);

if (angka % 4 == 0) {
    console.log(angka + " adalah kelipatan 4");
} else {
    console.log(angka + " bukan kelipatan 4");
}