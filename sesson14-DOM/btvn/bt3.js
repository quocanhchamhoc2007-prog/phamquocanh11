const form = document.getElementById("product-form");
const productList = document.getElementById("product-list");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

form.addEventListener("submit", function(event) {

event.preventDefault();

const name = nameInput.value;
const price = priceInput.value;
const li = document.createElement("li");
li.classList.add("product-item");

li.textContent = name + " - " + price + " VND ";
const deleteBtn = document.createElement("button");
deleteBtn.textContent = "Xóa";
deleteBtn.classList.add("delete-btn");
deleteBtn.addEventListener("click", function(){
const confirmDelete = confirm("Bạn có chắc muốn xóa sản phẩm này?");
if(confirmDelete){
li.remove();
}
});
li.appendChild(deleteBtn);
productList.appendChild(li);
nameInput.value = "";
priceInput.value = "";

});