let sosachmat = 0 ;
let hanton = 0 ;
let kiem = 0 ;
while(true) {
    let tt = prompt( "Tiếp tục kiểm kê sách tiếp theo? (có/không)").toLowerCase();
    if(tt == "không") {
        console.log("thoát chương trình");
        break;
        
    }else {
       let ms = prompt("vui lòng nhập mã sách");
       if (ms == "") {
        console.log("mã sách không được để trống");
        
       }else {
        let tensach = prompt ("vui lòng nhập tên sách");
        let Soluong = Number(prompt("vui lòng nhập số lượng sách trong kho"));
        let Tinhtrang = Number(prompt("nhập tình trạn sách (1/2)"));
        if (Tinhtrang == 2) {
            console.log("Tăng số sách mất");
            sosachmat++;
            
        }else if (Tinhtrang == 1 && Soluong == 0 ) {
            console.log("Tăng số sách hết hàng");
            
        }else if (Tinhtrang ==1 && Soluong >= 10) {
            console.log("Tăng số sách tồn kho nhiều");
            hanton++;
            
        }else {
            console.log("Tăng số sách tồn kho bình thường");
            
        }
       }

    }
        kiem++;
}
console.log("tổng số sách đã kiểm là "+kiem);
console.log("số sách bị mất là :" +sosachmat);
console.log("hàng tồn kho :"+hanton);



