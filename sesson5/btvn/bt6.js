let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];
let N = Number(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
for (let i = 0; i < N; i++) {
    let ID = "";
    let kiemtra = 0;

    while (kiemtra === 0) {
        ID = prompt("Nhập mã thẻ bạn đọc:");
        if (ID === "") {
            console.log("Mã thẻ không được để trống");
        } else {
            let trung = 0;
            for (let j = 0; j < readerCardIds.length; j++) {
                if (readerCardIds[j] === ID) {
                    trung = 1;
                    console.log("Mã thẻ bị trùng, nhập lại");
                    break;
                }
            }
            if (trung === 0) {
                kiemtra = 1;
            }
        }
    }
    readerCardIds.push(ID);
    let name = "";
    while (name === "") {
        name = prompt("Nhập tên bạn đọc:");
    }
    readerNames.push(name);
    let books = "";
    while (books === "") {
        books = prompt("Nhập các mã sách đang mượncách nhau bởi dấu phẩy:");
    }
    borrowedBookCodes.push(books);
    let day = -1;
    while (day < 0) {
        day = Number(prompt("Nhập số ngày quá hạn:"));
    }
    overdueDays.push(day);
}
let dem10 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 10) {
        dem10++;
    }
}
console.log("Số bạn đọc quá hạn >= 10 ngày:", dem10);
console.log(" Mã thẻ mượn cả sách JS và PYT:");
let coBanDoc = 0;
for (let i = 0; i < borrowedBookCodes.length; i++) {
    let dsSach = borrowedBookCodes[i].split(",");
    let coJS = 0;
    let coPYT = 0;
    for (let j = 0; j < dsSach.length; j++) {
        if (dsSach[j].startsWith("JS")) {
            coJS = 1;
        }
        if (dsSach[j].startsWith("PYT")) {
            coPYT = 1;
        }
    }
    if (coJS === 1 && coPYT === 1) {
        console.log(readerCardIds[i]);
        coBanDoc = 1;
    }
}
if (coBanDoc === 0) {
    console.log("Không có bạn đọc nào mượn cả JS và PYT");
}
let maxIndex = 0;
for (let i = 1; i < overdueDays.length; i++) {
    if (overdueDays[i] > overdueDays[maxIndex]) {
        maxIndex = i;
    }
}
console.log("c. Bạn đọc quá hạn nhiều nhất:");
console.log("Tên:", readerNames[maxIndex]);
let dem7 = 0;
for (let i = 0; i < overdueDays.length; i++) {
    if (overdueDays[i] >= 7) {
        dem7++;
    }
}
console.log("d. Cảnh báo:");
if (dem7 === 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (dem7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
