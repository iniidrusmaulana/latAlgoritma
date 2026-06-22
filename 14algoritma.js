let angkaThn = parseInt(process.argv[2]);

if ((angkaThn % 4 === 0 && angkaThn % 100 !== 0) || (angkaThn % 400 === 0)) {
    console.log(angkaThn + " -> Tahun Kabisat");
} else {
    console.log(angkaThn + " -> Bukan Kabisat");
}