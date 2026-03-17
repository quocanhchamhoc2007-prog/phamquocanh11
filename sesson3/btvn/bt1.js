let solan = prompt("nhập số lần mượn sách");
let Count = 0 ;
for( let i = 0 ; i <solan ; i ++ ){
    let name = prompt("nhập họ tên của bạn");
    let sach = prompt("nhập tên sách");
    let day = prompt("nhập số ngày mượn");
    if(day >14) {
    console.log("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
    
}else {
    console.log( "Mượn thành công");
    Count ++;
    
}
}
