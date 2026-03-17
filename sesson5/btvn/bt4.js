let booksId = [];
let booksName = [];
let bookstatus = [];
let N = Number(prompt("có bao nhiêu cuốn sách cần kiểm tra"));
for(let i =0 ; i < N ; i ++) {
    let Masach = "";
    while(Masach === "") {
        Masach = prompt("nhập mã sách");
    }
    booksId.push(Masach);
    let tensach = "";
    while(tensach ==="") {
        tensach = prompt("nhập tên sách");
    }
    booksName.push(tensach);
    let chon = "";
    let Status = Number(prompt(`
            "1. Hỏng nhẹ
            "2. Hỏng nặng
            "3. Cần sửa gấp" `));
            if(Status === 1) {
                chon = "hoảng nhẹ";
            }else if(Status ===2) {
                chon = "hoảng nặng";
            }else if(Status === 3) {
                chon = "cần sửa gấp";
            }
            bookstatus.push(chon);
}
let Choice ;
do {
    Choice = prompt(`
        1. Sửa tình trạng 1 cuốn sach
        2. Xoá 1 cuốn sách khỏi danh sách
        0. Kết thúc và in báo cáo`)
    switch (Choice) {
        case "1":
            let timkiem = prompt("nhập mã sách cần sửa");
            let timthay = -1 ;
            for(let i = 0 ; i < booksId.length ; i ++) {
                if(booksId[i] == timkiem ) {
                    timthay = i ;
                    break;
                }
                if(timthay !==-1) {
                    let luachon = Number(prompt(`
                        1.hỏng nhẹ
                        2.hỏng nặng
                        3.cần sửa gấp
                        4.đã sửa xong
                        5.loại bỏ`));
                        if(luachon === 1) {
                            bookstatus[timthay] = "hỏng nhẹ";
                        }else if (luachon === 2) {
                            bookstatus[timthay] = "hỏng nặng";

                        }else if (luachon === 3) {
                            bookstatus[timthay] = "cần sửa gấp";
                        }else if (luachon ===4) {
                            bookstatus[timthay] = "đã sửa xong";
                        }else if (luachon === 5) {
                            bookstatus[timthay] = "loại bỏ";
                        }
                        console.log("cập nhật trạng thái thành công");
                        
                }else {
                    console.log("không tìm thấy mã sách");
                    
                }
            }
            break;
        case "2":
            let xoa = prompt("nhập mã cần xoá");
            let index = -1 ;
            for(let i = 0 ; i <booksId.length ; i ++ ) {
                if(booksId[i] == xoa) {
                    index = i ;
                    break;
                }
            }
            if(index !==-1) {
            booksId.splice(index, 1);
            booksName.splice(index, 1);
            bookstatus.splice(index, 1);
            console.log("Đã xóa sách khỏi danh sách");
        } else {
            console.log("Không tìm thấy mã sách");
        }
            break;
        case "0":
            console.log("thoát chương trình");
            let dasua = 0;
            let loaibo = 0;

            for (let i = 0; i < bookstatus.length; i++) {
                if (bookstatus[i] === "đã sửa xong") {
                    dasua++;
                    
                }
                if (bookstatus[i] === "Loại bỏ"){

                    loaibo++;
                }
            }

            console.log("báo cáo cuối");
            console.log("Tổng số sách còn lại:", booksId.length);
            console.log("Số sách đã sửa xong:", dasua);
            console.log("Số sách loại bỏ:", loaibo);

            if (booksId.length > 0) {
                console.log("Danh sách sách còn lại:");
                for (let i = 0; i < booksId.length; i++) {
                    console.log(
                        `${i + 1}. Mã: ${booksId[i]} | Tên: ${booksName[i]} | Tình trạng: ${bookstatus[i]}`
                    );
                }
            } else {
                console.log("Không còn sách nào trong danh sách.");
            }
            break
        default:
            console.log("chỉ chọn từ 1 - 0 ");
            break;
    }
} while (Choice !=="2");

