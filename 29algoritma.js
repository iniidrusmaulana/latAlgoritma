let nilaiPixel = parseInt(process.argv[2]);

if (nilaiPixel > 255) {
    nilaiPixel = 255;
} else if (nilaiPixel < 0) {
    nilaiPixel = 0;
}

console.log("Nilai setelah clipping:", nilaiPixel);