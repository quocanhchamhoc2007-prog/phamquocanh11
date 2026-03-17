let pass = "123";
let solan = 0 ;
while (solan < 3) {
    pass = prompt("nhập mật khẩu");
    if (pass === "123") {
        console.log("đăng nhập thành công");
        break;
        
    }else {
        solan++ ;
         console.log("Sai mật khẩu");

    }
}
if (solan == 3 ) {
    console.log("tài khoản bị khoá");
    return ;
}
while(true) {
    let chon = Number(prompt ("vui lòng chọn chứ năng 1 - 2 -3"));
     let tongTien = 0;
    if (chon == 1) {
        let sl = prompt("Bạn muốn nhập bao nhiêu cuốn sách?") ;
        for( let i = 0 ; i <sl ; i ++) {
            let tien = prompt(` nhập giá tiền cuốn sách thứ ${i}`);
            if (tien < 0 ) {
                console.log(" giá tiền không hợp lệ - bỏ qua");
                continue;
            }
            tongTien +=tien ;
        }
        console.log("tong gia tri kho "+ tongTien);
        
    }else if (chon == 2) {
        for (let Khu = 0 ; Khu < 3 ; Khu ++) {
            for (let Ke =0 ; Ke < 5 ; Ke ++) {
                if(Khu == 2 && Ke == 3) {
                     console.log(`Khu vực ${khu} - Kệ ${ke} (Đang sửa chữa)`);
                    continue;
                }
                 console.log(`Khu vực ${khu} - Kệ ${ke}`);
            }
        }
    }
     else if (chon == "3") {
        console.log("Hẹn gặp lại!");
        break;
    }

    else {
        console.log("Lựa chọn không hợp lệ");
    }
}
