let tskndxl = 0 ;
let sknt = 0 ;
let kntt = 0 ;
let knn = 0 ;
let dxct = 0 ;
let phtt = 0 ;
while(true) {
    let kn = prompt("Có khiếu nại/phản hồi mới từ bạn đọc không? (có/không)").toLowerCase();
    if (kn == "không") {
        console.log("thoát chương trình");
        break;
        
    }else {
        let name = prompt("nhập tên bạn đọc");
        while(name == "") {
            name = prompt("vui lòng nhập lại không được để rỗng");
        }
        let mathe = prompt("vui lòng nhập mã thẻ");
        let lph = Number(prompt("vui lòng nhập loại phản hồi"));
        while(lhp <1 || lph >3) {
            console.log("vui lòng chỉ nhập từ 1 - 3");  
            lhp = prompt ("vui lòng nhập lại"); 
        }
        let mdnt = Number(prompt("vui lòng nhập mức độ nghiệp trọng (1-3)"));
        if(lph == 1 && mdnt == 3) {
            console.log("→ Chuyển ngay lãnh đạo - Khiếu nại nghiêm trọng");
            sknt++ ;
        }else if (lph ==1 && mdnt == 2) {
            console.log("→ Ghi nhận, sẽ xử lý trong ngày - Khiếu nại trung bình");
            kntt++ ;
        }else if (lph ==1 && mdnt == 1) {
            console.log("→ Xử lý ngay tại quầy - Khiếu nại nhẹ");
            knn++;
        }else if (lph ==2) {
            console.log("→ Cảm ơn! Đề xuất đã được ghi nhận");
            dxct++;
        }else if (lph == 3) {
            console.log("→ Cảm ơn bạn đã phản hồi tích cực!");
            phtt ++ ;
        }

    }
    tskndxl++;

}
console.log("Tổng số phản hồi/khiếu nại đã xử lý" +tskndxl);
console.log("Số khiếu nại nghiêm trọng (mức 3)"+sknt);
console.log("Số khiếu nại trung bình (mức 2)" +kntt);
console.log("Số khiếu nại nhẹ (mức 1)"+knn);
console.log("Số đề xuất cải thiện"+dxct);
console.log("Số phản hồi tích cực"+phtt);






