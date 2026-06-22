let namaKaryawan = process.argv[2];
let totalJam = parseInt(process.argv[3]);

let tarifNormal = 2000;
let tarifLembur = 3000;
let upahAkhir = 0;

if (totalJam > 48) {
    let jamLembur = totalJam - 48;
    upahAkhir = (48 * tarifNormal) + (jamLembur * tarifLembur);
} else {
    upahAkhir = totalJam * tarifNormal;
}

console.log("Nama:", namaKaryawan);
console.log("Upah Mingguan: Rp" + upahAkhir);