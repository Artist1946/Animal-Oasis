function toggleMode(){
document.body.classList.toggle("dark");
}

let lang="ar";
function toggleLang(){
if(lang==="ar"){
document.documentElement.dir="ltr";
document.documentElement.lang="en";
document.getElementById("title").innerText="Create Account";
document.getElementById("btn").innerText="Register";
document.getElementById("text").innerText="Already have an account?";
document.getElementById("link").innerText="Login";
lang="en";
}else{
location.reload();
}
}