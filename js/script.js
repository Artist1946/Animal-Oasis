let slides=document.querySelectorAll(".slide");
let dotsContainer=document.querySelector(".dots");
let index=0;

// Create dots
slides.forEach((_,i)=>{
    let dot=document.createElement("span");
    dot.classList.add("dot");
    if(i===0) dot.classList.add("active");
    dot.onclick=()=>showSlide(i);
    dotsContainer.appendChild(dot);
});

let dots=document.querySelectorAll(".dot");

function showSlide(i){
    slides[index].classList.remove("active");
    dots[index].classList.remove("active");
    index=i;
    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

function nextSlide(){
    let i=(index+1)%slides.length;
    showSlide(i);
}

function prevSlide(){
    let i=(index-1+slides.length)%slides.length;
    showSlide(i);
}

// Auto slide
setInterval(nextSlide,4000);

// Dark mode
function toggleMode(){
    document.body.classList.toggle("dark");
}

// Language toggle
let lang="ar";
function toggleLang(){
    if(lang==="ar"){
        document.documentElement.lang="en";
        document.documentElement.dir="ltr";
        document.getElementById("hero-title").innerText="Care With Love & Professionalism";
        document.getElementById("hero-text").innerText="We care about your pet's health and happiness";
        lang="en";
    }else{
        location.reload();
    }
}
async function send() {

const response = await fetch("https://api.openai.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": "Bearer YOUR_API_KEY"
  },
  body: JSON.stringify({
    model: "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content: "انت مساعد خاص بموقع بيع هواتف. اسعارنا: ايفون 15 = 900$, سامسونج S24 = 850$"
      },
      {
        role: "user",
        content: document.getElementById("msg").value
      }
    ]
  })
});

const data = await response.json();
document.getElementById("reply").innerText =
  data.choices[0].message.content;

}
