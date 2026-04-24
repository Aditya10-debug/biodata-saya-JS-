var nim = "NIM : 15240357";
var nama = "Nama : Ifan Aditya";
var usia = "Usia : 21 Tahun";
var arr = ["Sepak Bola", "Badminton", "Mancing"];
var teks = "Perkenalkan, nama saya Ifan Aditya. Saat ini saya berusia 21 tahun dan sedang menempuh pendidikan di UBSI Cut Mutia Bekasi. Di sela kesibukan kuliah, saya senang menghabiskan waktu dengan bermain sepak bola, badminton, dan juga mancing. Bagi saya, aktivitas tersebut bukan hanya sekadar hobi, tetapi juga cara untuk menjaga keseimbangan antara aktivitas akademik dan waktu santai.";

document.getElementById("nim").innerHTML = nim;
document.getElementById("nama").innerHTML = nama;
document.getElementById("usia").innerHTML = usia;
document.getElementById("hobi").innerHTML = "Hobi : " + arr.join(", ");
document.getElementById("teks").innerHTML = teks;
