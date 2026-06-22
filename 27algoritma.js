let totalAsli = parseInt(process.argv[2]);

let sisaBagi = totalAsli % 25;
let totalBulat = totalAsli - sisaBagi;

console.log("Total belanja setelah dibulatkan ke bawah: Rp" + totalBulat);