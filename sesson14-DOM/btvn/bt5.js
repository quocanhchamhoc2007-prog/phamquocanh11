const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function(){

const keyword = searchInput.value.toLowerCase();

const items = document.querySelectorAll(".product-item");

items.forEach(function(item){

const text = item.textContent.toLowerCase();

if(text.includes(keyword)){
item.style.display = "";
}else{
item.style.display = "none";
}

});

});