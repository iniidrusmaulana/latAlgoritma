let a = parseInt(process.argv[2]);
let b = parseInt(process.argv[3]);
let c = parseInt(process.argv[4]);

if (a <= b && b <= c) {
    console.log(a, b, c);
} else if (a <= c && c <= b) {
    console.log(a, c, b);
} else if (b <= a && a <= c) {
    console.log(b, a, c);
} else if (b <= c && c <= a) {
    console.log(b, c, a);
} else if (c <= a && a <= b) {
    console.log(c, a, b);
} else {
    console.log(c, b, a);
}