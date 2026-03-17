let tensach = prompt("nhập vào tên sách");
let ative = prompt(" nhập vào trạng thái của sách") ;
let year = prompt ("nhập vào năm xuất bản");
if (ative == "có sẵn" && year >=2021 || year <2026 ) {
    console.log("Sách này mới và có sẵn để mượn");
}else if (ative == "đã mượn" && year >= 2016 || year <2026) {
    console.log("Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
}else if (ative == "đã mượn" && year >= 2016 || year <2026) {
    console.log( "Sách này đã mượn và khá cũ");
}else if (ative == "có sẵn" &&  year >=2021 || year <2026) {
    console.log("Sách này có sẵn nhưng đã lâu năm"); 
} else {
    console.log("no le ver");
    
}