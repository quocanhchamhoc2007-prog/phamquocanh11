// 1. thao tác thêm dữ liệu lên localstorage
localStorage.setItem("userName" , "nguyễn văn b")
localStorage.setItem("age" , 20)
localStorage.setItem("ismeral" , true)
const user = [
    {
        id: 1,
        name : "nguyễn văn c"
    },
    {
        id:2 ,
        name : "nguyễn van 2"
    },
];
// dữ liệu kiểu objec aray khi lưu trên localstorage sẽ 
// không được hiểu bởi vì dữ liệu trên local phải cố định dạng json
// cáchc chuyển đổi dữ liệu từ dạnh js sang json

console.log(JSON.stringify(user));

localStorage.setItem("user" , user)
 // 2. thao tác đọc dữ liệu 
console.log("uesrname" , localStorage.getItem("userName"));
console.log("age" ,localStorage.getItem("age"));
// cách chuyển đội từ json sang js
console.log("user đã chuyển đổi" , JSON.parse (localStorage.getItem("user")));
// xoá 1 key khỏi local 
localStorage.removeItem("age");
// 4 xoá tất cả dữ liệu khỏi local
localStorage.clear();