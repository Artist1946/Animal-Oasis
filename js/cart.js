let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cartItems");

function renderCart(){
container.innerHTML="";
let total = 0;
let count = 0;

if(cart.length === 0){
container.innerHTML="<div class='empty'>السلة فارغة 🛒</div>";
document.getElementById("totalPrice").innerText="0 JD";
document.getElementById("itemsCount").innerText="0";
return;
}

cart.forEach((item,index)=>{
if(!item.quantity) item.quantity = 1;

total += item.price * item.quantity;
count += item.quantity;

container.innerHTML += `
<div class="cart-item">
<img src="https://images.unsplash.com/photo-1583511655826-05700d52f4d9">
<div class="item-info">
<h3>${item.name}</h3>
<p>${item.price} JD</p>

<div class="quantity">
<button onclick="changeQty(${index},-1)">-</button>
<span>${item.quantity}</span>
<button onclick="changeQty(${index},1)">+</button>
</div>
</div>

<button class="remove" onclick="removeItem(${index})">حذف</button>
</div>
`;
});

document.getElementById("totalPrice").innerText= total + " JD";
document.getElementById("itemsCount").innerText= count;

localStorage.setItem("cart", JSON.stringify(cart));
}

function changeQty(index,change){
cart[index].quantity += change;
if(cart[index].quantity <= 0){
cart.splice(index,1);
}
renderCart();
}

function removeItem(index){
cart.splice(index,1);
renderCart();
}

renderCart();