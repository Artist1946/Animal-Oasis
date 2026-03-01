function toggleMode(){
document.body.classList.toggle("dark");
}

let lang="ar";
function toggleLang(){
if(lang==="ar"){
document.documentElement.dir="ltr";
document.documentElement.lang="en";
document.getElementById("title").innerText="Login";
document.getElementById("btn").innerText="Sign In";
document.getElementById("text").innerText="Don't have an account?";
document.getElementById("link").innerText="Register";
lang="en";
}else{
location.reload();
}
}