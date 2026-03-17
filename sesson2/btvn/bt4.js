let tensach = prompt(" nhập vào tên sách");
let tennguoimuon = prompt("nhập vào tên người mượn");
let mucdoyeuthich = prompt(" nhập vào mức độ yêu thích của bạn (1-5)");
if (mucdoyeuthich == 5 || mucdoyeuthich == 4) {
    console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
    
}else if (mucdoyeuthich == 3) {
    console.log("Sách này khá ổn, có thể mượn");
    
}else if (mucdoyeuthich == 2 || mucdoyeuthich == 1) {
    console.log("Sách này bạn có thể cân nhắc mượn lại sau");
    
}else {
    console.log("không có ");
    
}