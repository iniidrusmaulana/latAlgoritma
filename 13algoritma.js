let inputThn = parseInt(process.argv[2]);

if (inputThn % 4 === 0) {
    console.log(inputThn + " termasuk tahun kabisat");
} else {
    console.log(inputThn + " bukan tahun kabisat");
}