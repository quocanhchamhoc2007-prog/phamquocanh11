const Number = [1,2,3,4,5,6,7,8,9,10];
for(let i=0 ; i < Number.length ; i ++) {
    console.log(Number[i]);
    
}
//sử dụng for each 
Number.forEach((number , index , array) => {
    console.log(number , index , array);
    
});
// bài toán lọc các phần tử trong mảng number cí giá trị chẵn và trả về mảng đó
let Newarray = [];
for(let i = 0 ; i <Number.length ; i ++) {
    if(Number % 2 ===0) {
Newarray.push(Number[i]);
    }
}
console.log("ds đã được thêm " , Newarray);

// sử dụng filter - trả về một mảng mới thoả mãn điều kiện
let newnumber = [];
const newnumber = Number.filter((element) => element % 2 !==0); 
console.log("neww number" , element);
// bài toán biến đổi mảng number thành 1 mảng mới có format số thứ tự 
let Con = [];
for(let i = 0 ; i <Number.length ; i ++) {
    Con.push(`số thứ tự ${Number[i]}`)
}
console.log("con",Con);
// map được sử dụng để duyêtj qua các phần tử của mảng ; trả về mảng mới có số lượng phần tử bằng với mảng cũ
const mapNumber = Number.map((element) => {
    return `số thứ tự ${element}`
});
const scores = [8,9,10,8,3];
const check =(scores) => {
    for(let i = 0 ; i <scores.length ; i ++) {
        if(scores[i] < 8) {
            return false;
        }
    }
    return true;
}
console.log("chekc ",check(scores));
// evert 
const Checkresrlt = scores.every((element) => element >=8 );
console.log("check",Checkresrlt);
//some duyệt ưua các phần tử của mảng kêm tra điều kiênnj đúng
// chỉ cần 1 ptuwr đún trả về true tất cả phần tử sai trả về flae
scores.some((element) => element < 8);
let Sum = 0 ;
for(let i = 0 ; i <Number.length ; i ++) {
    Sum += Number[i];
}
console.log("tổng ",Sum);
// reduce 
const Newsum = Number.reduce((previonvalude , currentvalude) => {
    return previonvalude + currentvalude;
});
console.log("newsum " , Newsum);



