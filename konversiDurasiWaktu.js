let totalDetik = parseInt(prompt("masukan durasi waktu dalam detik")); // Pake 'parseInt'
let sisaDetik;
let hari, jam, menit, detik;

hari = Math.floor(totalDetik / 86400); 
sisaDetik = totalDetik % 86400;

jam = Math.floor(sisaDetik / 3600);   
sisaDetik = sisaDetik % 3600;

menit = Math.floor(sisaDetik / 60);    
detik = sisaDetik % 60;

alert(`hasil konversi :\n ${totalDetik} detik =  ${hari} hari, ${jam} jam, ${menit} menit, ${detik} detik.`);