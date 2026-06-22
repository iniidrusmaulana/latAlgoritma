let ukurMeter = parseFloat(process.argv[2]);

let hitungInchi = ukurMeter / 0.0254;
let hitungKaki = ukurMeter / 0.3048;
let hitungYard = ukurMeter / 0.9144;

console.log("Panjang benda:");
console.log(hitungInchi.toFixed(2) + " inchi");
console.log(hitungKaki.toFixed(2) + " kaki");
console.log(hitungYard.toFixed(2) + " yard");