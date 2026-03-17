console.log("--Phiếu nhập kho --");
let namebook = prompt("nhập trên sách");
console.log("tên sách là : " +namebook);
let Fullname = prompt("nhập tên tác giả");
console.log("tên tác giả :" +Fullname);
let year = prompt("nhập năm xuất bản");
console.log("năm xuất bản :" +year);
let Price = prompt("nhập giá tiền sách");
console.log("giá tiền mỗi cuốn là:" +Price);
let number = prompt("số lượng nhập kho");
console.log("số lượng nhập kho là:" +number);
let ten = Fullname.slice(0 ,3);
let Songaunhieu = Math.random()*1000+1 ;
let so = Math.ceil(Songaunhieu);
let masach = ten + year + so ;
console.log("Mã sách là : " +masach);
let tonggiatri = number * Price ;
console.log("tổng giá trị :" +tonggiatri);
let ngaunhien = Math.random()*10 ;
let ngaunhien1 =Math.ceil(ngaunhien);
console.log("ngăn kệ gợi í "+ngaunhien1);











