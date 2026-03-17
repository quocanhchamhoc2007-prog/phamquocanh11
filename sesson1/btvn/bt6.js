let name = prompt("nhâp tên sách");
let ten1 = name.toUpperCase();
let ten2 = ten1.trim();
console.log("tên sách là :" +ten2);
let stt = prompt("nhâp số thứ tự sách trong thư viện");
let ma = "LIB -" + ten2 +`-`stt ;
console.log("mã sách là : " +ma);

