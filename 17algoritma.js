let poinUjian = parseFloat(process.argv[2]);
let grade = "";

if (poinUjian >= 80) {
    grade = "A";
} else if (poinUjian >= 70) {
    grade = "B";
} else if (poinUjian >= 55) {
    grade = "C";
} else if (poinUjian >= 40) {
    grade = "D";
} else {
    grade = "E";
}

console.log("Indeks Nilai Akhir:", grade);