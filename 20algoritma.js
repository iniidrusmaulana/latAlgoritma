let inputWaktu = process.argv[2]; 
let pecah = inputWaktu.split(":");
let h = parseInt(pecah[0]);
let m = parseInt(pecah[1]);
let s = parseInt(pecah[2]);

s = s + 1;

if (s == 60) {
    s = 0;
    m = m + 1;
    if (m == 60) {
        m = 0;
        h = h + 1;
        if (h == 24) {
            h = 0;
        }
    }
}

console.log("Jam baru -> " + h + ":" + m + ":" + s);