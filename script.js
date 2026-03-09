let button = document.getElementById("mode");

button.onclick = function(){

document.body.classList.toggle("dark");

if(button.innerText=="Dark Mode"){
button.innerText="Light Mode";
}
else{
button.innerText="Dark Mode";
}

}