"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numPrint() {
    let num1Input = document.getElementById('num1');
    let numInput = document.getElementById('num2');
    const output = document.getElementById("output");
    let num1 = Number(num1Input.value);
    let num2 = Number(numInput.value);
    output.innerHTML = "";
    let n = 0;
    for (let i = num1; i <= num2; i++) {
        console.log(n = i + n);
        output.innerHTML = n + "<br>";
    }
}
