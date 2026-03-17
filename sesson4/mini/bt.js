let solan = 0 ;
while(solan <3) {
    let acc = prompt("bạn hãy nhập tài khoản").toLowerCase();
    let pass = Number(prompt("bạn hãy nhập mật khẩu"));
    if(acc ==="admin" && pass ===12345) {
        console.log("đăng nhập thành công");
        break;
    }else {
        if(acc !=="admin") {
            console.log("sai tài khoản");
            
        }else if(pass !==12345) {
            console.log("sai mật khẩu");
        }
        solan ++ ;
    }
}
if(solan === 3) {
    console.log("tài khoản của bạn đã bị khoá");
    
}else {
    let Choice ;
    do {
        Choice = prompt(`
            1.Phân loại mã số sách (Số nguyên chẵn/lẻ)
            2.Thiết kế bản đồ kho sách (Dạng lưới)
            3.Dự toán phí bảo trì sách theo năm.
            4.Tìm mã số sách may mắn (Số nguyên tố/Số đặc biệt).
            5.Thoát 
            `)
        switch (Choice) {
            case "1":
                let Tongsach = 0 ;
                let sochan = 0 ;
                let sole = 0 ;
                while(true) {
                let maSach = Number(prompt("vui lòng nhập mã sách "));
                if(maSach ===0) {
                    break;
                }
                Tongsach ++ ;
                if (maSach %2 ===0) {
                    sochan++;
                    
                }else {
                    sole ++;
                }
                }
                console.log(`
                    Tổng số sách là : ${Tongsach}
                    Số sách chẵn là : ${sochan}
                    Só sách lẻ là ; ${sole}`);
                break;
            case "2" :
                let congchuoi = "";
                let hang = Number(prompt("nhập số hàng"));
                let Cot = Number(prompt("nhập số cột"));
                for(let i = 1 ; i <= hang ; i ++) {
                    for(let j = 1 ; j <= Cot ; j ++) {
                        if (i === j ) {
                            congchuoi += `[${i} - ${j}] (kệ ưu tiên)`;
                        }else {
                            congchuoi += `[${i} - ${j}] `;
                        }
                    }
                }
                console.log(congchuoi);
                
                break;
            case "3" :
                let slsachhienco = 0 ;
                let Phibaotri = 0 ;
                let tongtien = 0 ;
                let year = 0 ;
                slsachhienco = Number(prompt("nhập số lượng sách hiện có"));
                Phibaotri = Number(prompt("nhập số tiền"));
                year = Number(prompt("nhập số năm dự kiến"));
                for( let i = 1 ; i < year ; i ++) {
                    tongtien = slsachhienco * Phibaotri ;
                    console.log(`
                    só lượng sách hiện có : ${slsachhienco}
                    Tiền : ${Phibaotri}
                    Năm dự kiến : ${year}
                    Tổng tiền : ${tongtien}
                    `);
                    Phibaotri = Phibaotri * 1.1 ;
                }
                break ;
            case "4" :
                let Count = 0 ;
                let matrungthuong = " ";
                let N = Number(prompt("nhập vào N"));
                for(let i = 1 ; i <= N ; i ++) {
                    if ( i % 3 === 0 && i % 5 !== 0) {
                        matrungthuong += i + " " ;
                        Count ++ ;
                    }
                }
                console.log("các mã trúng thưởng" + matrungthuong);
                console.log("số mã trúng thưởng là :" + Count);
                break ;
            case "5" :
                console.log("thoát chương trình"); 
                break
            default:
                console.log("chỉ chọn từ 1 - 5");
                break;
        }
    } while (Choice !== "5");

}