let tensach = prompt("nhập vào tên sách");
let tennguoimuon = prompt(" nhập vào tên người mượn");
let tinhtrangsach = prompt("nhập vào tình trạng sách");
let Songay = prompt("nhập vào số ngày mượn");
let the = prompt("bạn có thẻ thư viện chưa ?");

if(tinhtrangsach == "có sẵn" && the =="đã có") {
    console.log("Chúc mừng, bạn có thể mượn sách này");
}else {
    console.log("bạn chưa có thẻ thư viện");
    
}
if (tinhtrangsach == "đã mượn" && Songay < 30) {
    if (the == "đã có") {
        console.log("Sách đang được mượn, vui lòng đợi đến khi trả lại");
        

    }else {
       console.log("Bạn không thể mượn sách nếu không có thẻ thư viện");
       
        
    }
}
if (tinhtrangsach == "không có sẵn" ) {
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
    
}