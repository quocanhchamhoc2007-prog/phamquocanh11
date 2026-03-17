const form = document.getElementById("product-form");
const productList = document.getElementById("product-list");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

form.addEventListener("submit", function(event){

event.preventDefault();

const name = nameInput.value;
const price = Number(priceInput.value).toLocaleString();

const li = document.createElement("li");
li.classList.add("product-item");

li.textContent = name + " - " + price + " VND ";

const editBtn = document.createElement("button");
editBtn.textContent = "Sửa giá";
editBtn.classList.add("edit-price-btn");

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Xóa";
deleteBtn.classList.add("delete-btn");

editBtn.addEventListener("click", function(){

let newPrice = prompt("Nhập giá mới (VND):");

if(newPrice !== null && newPrice !== ""){

let formattedPrice = Number(newPrice).toLocaleString();

li.childNodes[0].textContent =
name + " - " + formattedPrice + " VND ";

}

});

deleteBtn.addEventListener("click", function(){

const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");

if(confirmDelete){
li.remove();
}

});

li.appendChild(editBtn);
li.appendChild(deleteBtn);

productList.appendChild(li);

nameInput.value = "";
priceInput.value = "";

});