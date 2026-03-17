const form = document.getElementById("product-form");
const productList = document.getElementById("product-list");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");

form.addEventListener("submit", function(event) {

event.preventDefault();

const name = nameInput.value;
const price = priceInput.value;

const newProduct = {
name: name,
price: price
};

const li = document.createElement("li");
li.classList.add("product-item");

li.textContent = newProduct.name + " - " + newProduct.price + " VND";

productList.appendChild(li);

nameInput.value = "";
priceInput.value = "";

});