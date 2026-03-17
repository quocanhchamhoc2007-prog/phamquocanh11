console.log("hello");
//// khởi tạo mảng 
let listnumber = [1,2,3,4,5,6,7] ;
let Number = [] ;
// lấy giá trị trong mảng 
// tại chỉ số index = 3 
console.log(listnumber[3]);
// cập nhật phần tử tại vị trí thứ 5
listnumber[4] = 100 ;
console.log("phần tử tại vị trí thứ 5 : " + listnumber[4]);
// xoá giá trị trong mảng 3 cách 
// xoá tại đầu mảng - shift ;
console.log(listnumber);
listnumber.shift();
console.log(listnumber);
// xoá phần tử tại vị trí bất kì 
//listnumber.splice( xoá tại vị trí index nào , số lượng phần tử muốn xoá) 
// thêm vị trí vào mảng 
// thêm vào đầu mảng - unshift 
listnumber.unshift(-1) ;
//thêm vào cuối mang - push () ;
listnumber.push(5) ;
// thêm vào vị trí bất kì - splice 
//listnumber.splice(chỉ số index , 0 , muốn thêm) 
// duyệt mảng 
for ( let i = 0 ; i < listnumber.length ; i ++ ) {
    console.log(`${listnumber[i]}`);

}



