"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numPrint() {
    let num1Input = document.getElementById('num1');
    let num1 = Number(num1Input.value);
    let num = num1;
    let count = 0;
    while (num > 0) {
        count++;
        num = Math.floor(num / 10);
    }
    console.log(count);
}
