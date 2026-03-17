 let name = prompt(" nhập vào tên người dùng");
let vaitro = prompt("nhập vào vai trò ");
let sodu = prompt("nhập vào số dư ");
let ttt = prompt("nhập vào trạng thái thẻ");
let songay = prompt("nhập vào số ngày quá hạn");
console.log("--- HỆ THỐNG MƯỢN TRẢ ---");
switch (vaitro) {
    case "admin":
        console.log("Chào Admin, bạn có toàn quyền hệ thống");
        
        break;
    case "student": 
    console.log("Chào sinh viên, bạn có thể mượn sách");
        break ;
    case "guest":
        console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
        break;
    default:
        console.log("Lỗi: Vai trò không hợp lệ");
        break;
}
if (name !==""  && vaitro == "admin" || vaitro == "student" && sodu > 0 && ttt == "true") {
    console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
    
}else {
    console.log("YÊU CẦU BỊ TỪ CHỐI và ghi rõ lý do (nếu có thể)");
    
}
let phiphat ;
if (songay <=0 ){
    console.log("Cảm ơn bạn đã trả đúng hạn");
    
}else if (songay>=1 &&songay <= 5) {
    console.log(" Phạt 5.000đ/ngày.");
    
}else if (songay >=6 && songay <=10) {
    console.log(" Phạt 10.000đ/ngày.");
    
}else if (songay > 10) {
    console.log(" Phạt 200.000đ");
    console.log("TÀI KHOẢN BỊ KHÓA");
    
}

