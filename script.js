let buttons = document.querySelectorAll(".operation");
let result = document.getElementById("result");

function calculate(event) {
let number1 = Number(document.getElementById("num1").value);
let number2 = Number(document.getElementById("num2").value);


let clickedButton = event.target.id;
let answer;

if (clickedButton === "add") {
    answer = number1 + number2;
}
else if (clickedButton === "sub") {
    answer = number1 - number2;
}
else if (clickedButton === "mul") {
    answer = number1 * number2;
}
else if (clickedButton === "div") {
    if (number2 === 0) {
        answer = "Cannot divide by 0";
    } else {
        answer = number1 / number2;
    }
}
else if (clickedButton === "square") {
    answer = 1;
    for (let i = 0; i < 2; i++) {
        answer *= number1;
    }
}
else if (clickedButton === "cube") {
    answer = 1;
    for (let i = 0; i < 3; i++) {
        answer *= number1;
       }
}
result.innerText = "Result: " + answer;
}

for (let i = 0; i < buttons.length; i++) {
buttons[i].addEventListener("click", calculate);
}
