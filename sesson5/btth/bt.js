let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let Choice ;
do {
    Choice = prompt(`
        1 - Hiển thị sách:
        2 - Thêm sách mới:
        3 - Mượn sách:
        4 - Cập nhật sách:
        5 - Sắp xếp:
        `)
        switch (Choice) {
            case "1":
            console.log("_____danh dách______");
            for(let i = 0 ; i <books.length ; i ++) {
                console.log(`${[i+1]} - ${books[i]}`);
            }
                break;
            case "2" :
            let newbook = prompt("vui lòng nhập tên sách mới");
            books.push(newbook);
            console.log("Đã thêm thành công!");
                break ;
            case "3" :
                let muonsach = prompt("vui lòng nhập tên sách muốn mượn");
                let index =  books.indexOf(muonsach);
                if(index === -1) {
                    console.log("Không có sách này trong kho");
                    
                }else {
                    books.splice(index , 1);
                    console.log(`Đã cho mượn sách - ${[muonsach]}`);
                }
                break ;
            case "4" :
                let uppdatesach =( prompt("nhập tên sách cũ cần chỉnh sửa").trim());
                let indexsach = books.indexOf(uppdatesach);
                if (indexsach === -1) {
                    console.log("không tìm thấy sachs  trong kho");
                    
                }else {
                    let Tenmoi = prompt("nhập tên sách mới");
                    books[indexsach] = Tenmoi ;
                }

                break ;
            case "5" :
                books.sort() ;
                console.log("danh sách sau khi sắp sếp");
                for(let i = 0 ; i <books.length ; i ++){
                    console.log(`${[i +1 ]} - ${books[i]}`);
                }
                
                break ;
            case "0" :
                break
            default:
                console.log("chỉ chọn từ 1 - 5");
                
                break;
        }
} while (Choice!=="5");
