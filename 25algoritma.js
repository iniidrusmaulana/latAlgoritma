let sisiA = parseInt(process.argv[2]);
let sisiB = parseInt(process.argv[3]);
let sisiC = parseInt(process.argv[4]);

let kuadratA = sisiA * sisiA;
let kuadratB = sisiB * sisiB;
let kuadratC = sisiC * sisiC;

if (kuadratA + kuadratB == kuadratC) {
    console.log("Segitiga Siku-siku");
} else if (kuadratA + kuadratB > kuadratC) {
    console.log("Segitiga Lancip");
} else {
    console.log("Segitiga Tumpul");
}