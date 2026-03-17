let booksId = [] ;
let booksName = [];
let inventoryQuantity = [];
let N = Number(prompt( "Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay? "));
for(let i = 0 ; i <N ; i ++){
    let Masach = "";
    while(Masach === "") {
        Masach = prompt("nhập mã sách");
    }
    booksId.push(Masach);
    let tensach = "";
    while(tensach ===""){
        tensach = prompt("nhập tên sách");
    }
    booksName.push(tensach);
    let tonkho = prompt("nhập số lượng hàng tồn kho");
    inventoryQuantity.push(tonkho);
    }
console.log("danh sách ");
for(let i = 0 ; i < booksId.length ; i ++) {
    console.log(`${[i+1]}- mã sách : ${booksId[i]} - tên ${booksName[i]} - còn :${inventoryQuantity[i]}`);
}
let Count = 0 ;
for(let i = 0 ; i <inventoryQuantity.length ; i ++) {
    if(inventoryQuantity.length[i] < 5) {
        Count ++;
    }
    if(inventoryQuantity.length[i] === 0 ) {
       console.log(`các mã không còn hàng : ${booksId[i]}`);
        
    }
}
console.log("số sách tồn kho < 5 là : " + Count);


