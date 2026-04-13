// -----------------TASK 1-----------------
let name = prompt("Enter Your Name : ");
document.getElementById("task1").innerHTML = name;

// ----------------Task 2----------------
let time = new Date().getHours();

if (time >= 4 && time < 11) {
    document.getElementById("2").innerHTML = "Good Morning";
}
else if (time >= 11 && time < 17) {
    document.getElementById("2").innerHTML = "Good Afternoon";
}
else if (time >= 17 && time <= 19) {
    document.getElementById("2").innerHTML = "Good Evening";
}
else {
    document.getElementById("2").innerHTML = "Good Night";
}

// -----------------TASK 3-----------------------
let day = new Date().getDay();

switch (day) {
    case 0:
        document.getElementById("3").innerHTML = "Today is Sunday";
        break;
    case 1:
        document.getElementById("3").innerHTML = "Today is Monday";
        break;
    case 2:
        document.getElementById("3").innerHTML = "Today is Tuesday";
        break;
    case 3:
        document.getElementById("3").innerHTML = "Today is Wednesday";
        break;
    case 4:
        document.getElementById("3").innerHTML = "Today is Thursday";
        break;
    case 5:
        document.getElementById("3").innerHTML = "Today is Friday";
        break;
    case 6:
        document.getElementById("3").innerHTML = "Today is Saturday";
        break;
}

// -----------------TASK 4------------------------------
function showmonths() {
    let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    let result = "";

    for (let i of months) {
        result += i + " ";
    }

    document.getElementById("4").innerHTML = result;
}

// -----------------------TASK 5--------------
document.getElementById("alertbtn").addEventListener("click", function () {
    alert("Button was clicked");
});

// -----------------------TASK 6-----------------
function press(value) {
    document.getElementById("display").value += value;
}

function cleardisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    try {
        let result = eval(document.getElementById("display").value);
        document.getElementById("display").value = result;
    } catch {
        document.getElementById("display").value = "Error";
    }
}