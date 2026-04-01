console.log("Admin dashboard loaded");
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
document.body.classList.toggle("dark");
});
const ctx = document.getElementById('salesChart');

new Chart(ctx, {
type: 'bar',
data: {
labels: ['Jan','Feb','Mar','Apr','May'],
datasets: [{
label: 'Sales',
data: [12,19,8,15,20],
backgroundColor: 'blue'
}]
}
});
function login(){

let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user === "admin" && pass === "1234"){
window.location.href = "index.html";
}
else{
alert("Invalid login");
}

}