let urutanBln = parseInt(process.argv[2]);
let daftarBln = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

if (urutanBln >= 1 && urutanBln <= 12) {
    console.log("Bulan: " + daftarBln[urutanBln - 1]);
} else {
    console.log("Nomor bulan tidak valid!");
}