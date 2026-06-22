let titikX = parseFloat(process.argv[2]);
let titikY = parseFloat(process.argv[3]);

if (titikX > 0 && titikY > 0) {
    console.log("Titik terletak di Kuadran I");
} else if (titikX < 0 && titikY > 0) {
    console.log("Titik terletak di Kuadran II");
} else if (titikX < 0 && titikY < 0) {
    console.log("Titik terletak di Kuadran III");
} else if (titikX > 0 && titikY < 0) {
    console.log("Titik terletak di Kuadran IV");
} else {
    console.log("Titik tidak terletak di kuadran manapun");
}