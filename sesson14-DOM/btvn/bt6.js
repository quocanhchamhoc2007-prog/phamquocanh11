const sortAscBtn = document.getElementById("sort-asc");
const sortDescBtn = document.getElementById("sort-desc");

sortAscBtn.addEventListener("click", function(){

products.sort((a,b)=> a.price - b.price);

renderProducts();

});

sortDescBtn.addEventListener("click", function(){

products.sort((a,b)=> b.price - a.price);

renderProducts();

});