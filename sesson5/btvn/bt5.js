let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let N = Number(prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay"));
for (let i = 0; i < N; i++) {
    let ID = "";
    let kiemtra = 0;
    while (kiemtra === 0) {
        ID = prompt("Nhập mã sách:");
        if (ID === "") {
            console.log("Mã sách không được để trống");
        } else {
            let trung = 0;
            for (let j = 0; j < booksId.length; j++) {
                if (booksId[j] === ID) {
                    trung = 1;
                    console.log("Mã sách bị trùng, nhập lại");
                    break;
                }
            }

            if (trung === 0) {
                kiemtra = 1; 
            }
        }
    }
    booksId.push(ID);
    let name = "";
    while (name === "") {
        name = prompt("Nhập tên sách:");
    }
    booksName.push(name);
    let theloai = "";
    while (theloai === "") {
        theloai = prompt("Nhập thể loại");
    }
    booksCategory.push(theloai);
    let quantity = -1;
    while (quantity < 0) {
        quantity = Number(prompt("Nhập số lượng tồn kho (>= 0):"));
    }
    inventoryQuantity.push(quantity);
}
let demlt = 0;
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].toLowerCase().includes("lập trình")) {
        demlt++;
    }
}
console.log("Tổng số sách thuộc thể loại lt :", demlt);
console.log("Các mã sách thuộc cả JavaScript và Web:");
let coSach = 0;
for (let i = 0; i < booksCategory.length; i++) {
    let the = booksCategory[i].toLowerCase();
    if (the.includes("javascript") && the.includes("web")) {
        console.log(booksId[i]);
        coSach = 1;
    }
}

if (coSach === 0) {
    console.log("Không có sáh nào thuộc cả hai thể loại này");
}
let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < inventoryQuantity[minIndex]) {
        minIndex = i;
    }
}
console.log("Sách có số lượng tồn kho thấp nhất:");
console.log("Mã sách:"+booksId[minIndex]);
console.log("Tên sách:"+ booksName[minIndex]);
console.log("Thể loại:"+ booksCategory[minIndex]);
console.log("Số lượng tồn kho:"+inventoryQuantity[minIndex]);