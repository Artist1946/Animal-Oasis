
let cart = JSON.parse(localStorage.getItem("serviceCart")) || [];
let box = document.getElementById("cartBox");

if(cart.length === 0){
box.innerHTML="<p class='empty'>لا يوجد خدمات مضافة</p>";
}else{

let total = 0;

cart.forEach((item,index)=>{
total += item.price;

box.innerHTML += `
<div class="item">
<span>${item.name} - ${item.price} JD</span>
<button class="delete" onclick="removeItem(${index})">حذف</button>
</div>
`;
});

box.innerHTML += `<div class="total">المجموع: ${total} JD</div>`;

box.innerHTML += `
<div class="form">
<input type="text" id="customerName" placeholder="اسمك الكامل">
<input type="tel" id="customerPhone" placeholder="رقم الهاتف">
<input type="text" id="customerAddress" placeholder="العنوان (اختياري)"></input>
<input type="text" id="customerNotes" placeholder="ملاحظات إضافية (اختياري)"></input>
<input type="hidden" id="orderDetails" value="${cart.map(i=>i.name).join(", ")}"></input>
<input type="hidden" id="orderTotal" value="${total}"></input>
<button onclick="sendOrder()">تأكيد وإرسال عبر واتساب</button>
</div>
`;
}

function removeItem(index){
cart.splice(index,1);
localStorage.setItem("serviceCart",JSON.stringify(cart));
location.reload();
}

function sendOrder(){

let name = document.getElementById("customerName").value;
let phone = document.getElementById("customerPhone").value;

if(name==="" || phone===""){
alert("يرجى إدخال الاسم ورقم الهاتف");
return;
}

let message = "طلب خدمات جديد:%0A";
let total = 0;

cart.forEach(item=>{
message += `- ${item.name} (${item.price} JD)%0A`;
total += item.price;
});

message += `%0Aالمجموع: ${total} JD`;
message += `%0Aالاسم: ${name}`;
message += `%0Aالهاتف: ${phone}`;

let whatsappNumber = "9627XXXXXXXX"; // ضع رقمك هنا بدون +

window.open(`https://wa.me/${whatsappNumber}?text=${message}`);

localStorage.removeItem("serviceCart");
}
function goBack(){
    window.history.back();
}
function goBack(){
    window.location.href="services.html";
}