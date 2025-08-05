
function translation(){
const C = document.getElementById('celsius').value;
const F = (C * 9/5) + 32;
document.getElementById("result").innerHTML=F
}