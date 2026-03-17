// lấy ra nội dung của một thẻ cần thông qua 2 bước 
// bước 1 - lấy ra phần tử đó 
const hedingElement = document.querySelector("#heding1");
const heding2Element = document.querySelector("#heding2");
const listElement = document.querySelector("#list");
const contentElement = document.querySelector("conten");
const bodyElement = document.body
// bước 2 - thông qua phần tử sẽ truy cập vào nội dung
console.log("texcontent",hedingElement.textContent);
console.log("innerhtml",hedingElement.innerHTML);
console.log("innertex",hedingElement.innerText);
// thay đổi nội dung thẻ
hedingElement.textContent = " nội dung đã đuoqcj thay đoor";
heding2Element.innerHTML = "nội dung 2 bị thay đổi";
listElement.innerText = "<li>nội dung 1</li>";
// thay đổi style của 1 phần tử html bằng js
//contentElement.style.color = "red";
//contentElement.style.fontweight = "700";
contentElement.classList.add("content");
//xoá class 
contentElement.classList.remove("text");
// tạo 1 thẻ html bằng js
const divElement = document.createElement("div");
divElement.textContent = "nội dung thẻ div"
divElement.setAttribute("class" , "content");
divElement.setAttribute("id","content");
// gán thẻ vừa tạo vào 1 vị trí cụ thể
bodyElement.append(divElement);
