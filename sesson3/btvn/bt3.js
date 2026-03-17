let Count = 0 ;
while(true) {
    let giahan = prompt("Có yêu cầu gia hạn mới không? (có/không)").toLowerCase();
    if(giahan == "không") {
        console.log("kết thúc chương trình");
        break;
        
    }else {
       let name = prompt("nhập họ và tên");
       let sach = prompt("nhập tên sách");
       let daymuon = Number(prompt("nhập số ngày mượn"));
       while(daymuon <1) {
         daymuon = prompt("vui lòng nhập >1");
       }
        gaihan = Number(prompt("Nhập số ngày muốn gia hạn"));
       while(gaihan < 1) {
        gaihan = prompt("vui lòng nhập số ngày >1");
       } 
       let tong = daymuon + gaihan ;
    if (tong > 60 ){
        console.log("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        
    }else if (tong >45){
        console.log("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        
    }else {
        console.log("Gia hạn thành công");
        Count ++ ;
    }
    }
}
console.log("Số lần gia hạn thành công" +Count);
