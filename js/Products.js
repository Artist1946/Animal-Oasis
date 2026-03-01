let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
document.getElementById("cartCount").innerText = cart.length;
}

updateCartCount();

function addToCart(name,price){
cart.push({name,price});
localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
alert("تمت الإضافة للسلة ✅");
}
function toggleMode(){
document.body.classList.toggle("dark");
}

function scrollToProducts(){
document.getElementById("products").scrollIntoView({behavior:"smooth"});
}