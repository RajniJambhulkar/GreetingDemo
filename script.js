function greet(){
    document.getElementById("message").innerText = "Hello Everyone!!";
}

function showDate(){
    document.getElementById("message").innerText = new Date().toLocaleDateString();
}
function clear(){
    document.getElementById("message").innerText = "";
}