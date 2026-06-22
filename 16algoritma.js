let staf = process.argv[2];
let tipeGol = process.argv[3];
let durasiKerja = parseInt(process.argv[4]);

let bayaranJam = 0;
if (tipeGol === "A") bayaranJam = 4000;
else if (tipeGol === "B") bayaranJam = 5000;
else if (tipeGol === "C") bayaranJam = 6000;
else if (tipeGol === "D") bayaranJam = 7500;

let nominalPokok = 0;
let nominalLembur = 0;

if (durasiKerja > 48) {
    nominalPokok = 48 * bayaranJam;
    nominalLembur = (durasiKerja - 48) * 3000;
} else {
    nominalPokok = durasiKerja * bayaranJam;
}

console.log("Nama Staf:", staf);
console.log("Gaji Total: Rp" + (nominalPokok + nominalLembur));