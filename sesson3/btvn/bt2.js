let solan = prompt("Hôm nay có bao nhiêu lượt trả sách?") ;
  let count = 0 ;
for (let i = 0 ; i <solan ; i ++) {
    let hoten = prompt("nhập họ tên người trả");
    let tensach = prompt("nhập tên sách");
    let day = prompt("số ngày mượn thực tế");
    while(day<1) {
        console.log("nhập lại cho đến khi >1");
        day = prompt ("nhập lại số ngày mượn");
        
    }
        if(day <=14 ) {
            console.log("trả đúng hạn");
            
        }else if (day >=15 && day <21) {
            console.log("Trả muộn nhẹ" + "Phạt nhắc nhở");
            count++ ;
            
        }else {
            console.log( "Quá hạn nghiêm trọng" + "Cần ghi biên bản phạt");
            count++;
            
        }
    }
console.log("tổng số lượt sách trả :" +solan);
console.log("số lần quá hạn :"+ count);

