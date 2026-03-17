let books = [];
let n = prompt("Hôm nay có bao nhiêu cuốn sách bị trả muộn");
for(let i = 0 ; i < n ; i ++) {
    let tensach = prompt("nhập tên sách bị trả");
    books.push(tensach);
}
console.log("tổng số sách bị trả là  : " +n);
console.log("_____danh sách sách bị trả là :");
for( let i = 0 ; i <books.length ; i ++) {
    console.log(`${[i+1]} - ${books[i]}`);
}
let Dem = 0 ;
for(let i = 0 ; i < books.length ; i ++) {
    if(books[i].length > 20 ){
        Dem ++ ;
    }
}
console.log("các tên có > 20 kí tự là : " + Dem);

