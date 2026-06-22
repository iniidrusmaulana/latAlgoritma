let totalHari = parseInt(prompt("Masukkan total hari proyek:"));

let thn = Math.floor(totalHari / 365);
let bln = Math.floor((totalHari % 365) / 30);
let hri = (totalHari % 365) % 30;

alert(`Hasil:\n${thn} tahun, ${bln} bulan, ${hri} hari`);