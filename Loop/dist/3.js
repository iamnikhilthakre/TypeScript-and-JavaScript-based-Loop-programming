"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numPrint() {
    let num1Input = document.getElementById('num1');
    let numInput = document.getElementById('num2');
    const output = document.getElementById("output");
    let num1 = Number(num1Input.value);
    let num2 = Number(numInput.value);
    output.innerHTML = "";
    for (let i = num1; i <= num2; i++) {
        if (i % 2 == 0) {
            console.log(i);
            output.innerHTML += i + "<br>";
        }
    }
}
