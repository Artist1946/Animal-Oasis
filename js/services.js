function orderService(name,price){

let cart = JSON.parse(localStorage.getItem("serviceCart")) || [];

cart.push({name,price});

localStorage.setItem("serviceCart",JSON.stringify(cart));

window.location.href="service-cart.html";
}
function goBack(){
    window.location.href="index.html";
}