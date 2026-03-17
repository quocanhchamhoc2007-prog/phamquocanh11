let books = [] ;
let n = prompt("nhập vào số sách muốn trả");
for(let i = 0 ; i < n ; i ++) {
    let tensach = prompt(`nhập vào tên sách muốn trả thứ ${i+1}`);
    books.push(tensach);
}
console.log("tổng số sách trả là :" +n);
console.log("danh sách sách được trả là ");
for(let i = 0 ; i < books.length ; i ++){
    console.log(`sách thứ ${[i+1]} - tên sách : ${[i]}`);
}

