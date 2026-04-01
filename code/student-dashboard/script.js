let id=1;

/* LOGIN */

function login(){

let u=document.getElementById("username").value;
let p=document.getElementById("password").value;

if(u=="Munu" && p=="1234"){

document.getElementById("loginPage").style.display="none";
document.getElementById("dashboard").style.display="block";

}
else{

alert("Wrong login");

}

}

/* SHOW FORM */

function showForm(){

document.getElementById("form").style.display="block";

}

/* ADD STUDENT */

function addStudent(){

let name=document.getElementById("name").value;
let course=document.getElementById("course").value;

let table=document.getElementById("studentTable");

let row=table.insertRow();

row.insertCell(0).innerText=id++;
row.insertCell(1).innerText=name;
row.insertCell(2).innerText=course;

row.insertCell(3).innerHTML=
'<button onclick="editStudent(this)">Edit</button> '+
'<button onclick="deleteStudent(this)">Delete</button>';

}

/* DELETE */

function deleteStudent(btn){

let row=btn.parentNode.parentNode;
row.remove();

}

/* EDIT */

function editStudent(btn){

let row=btn.parentNode.parentNode;

let name=prompt("Edit Name",row.cells[1].innerText);
let course=prompt("Edit Course",row.cells[2].innerText);

row.cells[1].innerText=name;
row.cells[2].innerText=course;

}

/* SEARCH */

function searchStudent(){

let input=document.getElementById("search").value.toLowerCase();

let rows=document.getElementById("studentTable").getElementsByTagName("tr");

for(let i=1;i<rows.length;i++){

let name=rows[i].cells[1].innerText.toLowerCase();

if(name.includes(input)){
rows[i].style.display="";
}
else{
rows[i].style.display="none";
}

}

}

/* CHART */

let ctx=document.getElementById("chart");

new Chart(ctx,{

type:'bar',

data:{
labels:["Jan","Feb","Mar","Apr","May","Jun","july","Aug","Sept","Oct","Nov","Dec"],

datasets:[{

label:"Attendance %",

data:[80,85,75,88,92,81,84,89,79,95,88,79],

backgroundColor:"Blue"

}]

},

options:{
animation:{
duration:2000
}
}

});