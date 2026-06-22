let tgl1 = prompt("Masukkan tanggal 1 (d-m-y):");
let tgl2 = prompt("Masukkan tanggal 2 (d-m-y):");

let [d1, m1, y1] = tgl1.split("-").map(Number);
let [d2, m2, y2] = tgl2.split("-").map(Number);

let total1 = (y1 * 365) + (m1 * 30) + d1;
let total2 = (y2 * 365) + (m2 * 30) + d2;
let selisih = Math.abs(total1 - total2);

let thn = Math.floor(selisih / 365);
let bln = Math.floor((selisih % 365) / 30);
let hri = (selisih % 365) % 30;

alert(`Jaraknya:\n${thn} tahun, ${bln} bulan, ${hri} hari`);