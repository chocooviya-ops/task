document.addEventListener("DOMContentLoaded", function () {

    let form = document.getElementById("myform");
    form.addEventListener("submit", function (event){
    event.preventDefault();
let fname = document.getElementById("fname").value;
let lname = document.getElementById("lname").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;
let employeeID = document.getElementById("employeeID").value;
let department = document.getElementById("Department").value;
let date = document.getElementById("date").value;

alert(
    "First Name: " + fname +
    "\nLast Name: " + lname +
    "\nEmail: " + email +
    "\nPhone: " + phone +
    "\nEmployee ID: " + employeeID +
    "\nDepartment: " + department +
    "\nDate: " + date
);
});
});