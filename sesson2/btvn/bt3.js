let tensach = prompt("NHập vào tên sách");
let theloai = prompt("Nhập vào thể loại sách");
let tinhtrangsach = prompt("nhập vào tình trạng sách");
if (theloai == "Khoa học " || theloai == "Lịch sử") {
    if (tinhtrangsach == "có sẵn") {
        console.log("Sách này có sẵn trong thư viện");
        
    }else {
        console.log("Sách đã được mượn");
        
    }
} else if (theloai == "Văn học" || theloai == "Truyện") {
    console.log("Sách này có thể đọc giải trí");
    
}