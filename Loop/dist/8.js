"use strict";

function numPrint() {
    let num1Input = document.getElementById('num1');
    let num1 = Number(num1Input.value);
    let num = num1;
    const output = document.getElementById("output");
    output.innerHTML = "";
        console.log(`Multiplication of ${num}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${i * num}`);
        output.innerHTML;
    }
}
